import {DatabaseNotConfiguredError} from './dbClient';
import {
  buildReviewerSetCookie,
  createAdminBearerToken,
  createSignedReviewerToken,
  extractClientIpHash,
  isRequestHttps,
  parseCookies,
  REVIEWER_COOKIE_NAME,
  validateAndAnalyzeReviewInput,
  validateRecipeId,
  verifyAdminBearerHeader,
  verifyCsrfHeaders,
  verifySignedReviewerToken,
} from './reviewSecurity';
import {
  authenticateAdminPassword,
  checkRateLimit,
  claimInitialAdminPassword,
  deleteReviewById,
  getAdminSetupState,
  getPublicRecipeReviews,
  listAdminReviews,
  moderateReviewStatus,
  submitNewReview,
  updateExistingReview,
  type ReviewStatus,
} from './reviewsService';

export interface GenericApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface GenericApiResponse {
  statusCode: number;
  headers: Record<string, string | string[]>;
  body: Record<string, unknown>;
}

function getQueryParam(
  query: Record<string, string | string[] | undefined> | undefined,
  key: string,
): string {
  const val = query?.[key];
  if (Array.isArray(val)) return val[0] ?? '';
  return typeof val === 'string' ? val : '';
}

function getHeader(
  headers: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined {
  const lower = key.toLowerCase();
  const val = headers[lower] ?? headers[key];
  if (Array.isArray(val)) return val[0];
  return typeof val === 'string' ? val : undefined;
}

function handleUnexpectedError(err: unknown): GenericApiResponse {
  if (err instanceof DatabaseNotConfiguredError) {
    return {
      statusCode: 503,
      headers: {'Cache-Control': 'no-store'},
      body: {
        ok: false,
        code: 'DATABASE_NOT_CONFIGURED',
        error:
          'Recipe ratings database is currently being configured. Please try again shortly.',
      },
    };
  }
  console.error('Reviews API error:', err);
  return {
    statusCode: 500,
    headers: {'Cache-Control': 'no-store'},
    body: {
      ok: false,
      error: 'Something went wrong while processing your request. Please try again.',
    },
  };
}

/**
 * Handles GET, POST, and PUT for /api/reviews
 */
export async function handlePublicReviewsRequest(
  req: GenericApiRequest,
): Promise<GenericApiResponse> {
  const method = (req.method || 'GET').toUpperCase();
  const cookieHeader = getHeader(req.headers, 'cookie');
  const cookies = parseCookies(cookieHeader);
  const existingCookie = verifySignedReviewerToken(cookies[REVIEWER_COOKIE_NAME]);
  const isHttps = isRequestHttps(req.headers);

  try {
    if (method === 'GET') {
      const recipeId = validateRecipeId(getQueryParam(req.query, 'recipeId'));
      if (!recipeId) {
        return {
          statusCode: 400,
          headers: {'Cache-Control': 'no-store'},
          body: {ok: false, error: 'A valid recipeId query parameter is required.'},
        };
      }

      const page = Number(getQueryParam(req.query, 'page') || '1') || 1;
      const limit = Number(getQueryParam(req.query, 'limit') || '6') || 6;
      const summaryOnly = getQueryParam(req.query, 'summaryOnly') === '1';

      const data = await getPublicRecipeReviews({
        recipeId,
        page,
        limit,
        reviewerHash: summaryOnly ? null : existingCookie.reviewerHash,
        summaryOnly,
      });

      const cacheHeader = summaryOnly
        ? 'public, max-age=30, s-maxage=60, stale-while-revalidate=300'
        : 'private, no-cache';

      return {
        statusCode: 200,
        headers: {
          'Cache-Control': cacheHeader,
          'X-Content-Type-Options': 'nosniff',
        },
        body: {
          ok: true,
          ...data,
        },
      };
    }

    if (method === 'POST' || method === 'PUT') {
      // CSRF protection for state-changing requests
      const csrf = verifyCsrfHeaders(req.headers);
      if (!csrf.ok) {
        return {
          statusCode: 403,
          headers: {'Cache-Control': 'no-store'},
          body: {ok: false, error: csrf.reason || 'Forbidden request.'},
        };
      }

      // Parse & validate input
      const validation = validateAndAnalyzeReviewInput(req.body);
      if (!validation.ok || !validation.recipeId || !validation.displayName || !validation.rating) {
        return {
          statusCode: 400,
          headers: {'Cache-Control': 'no-store'},
          body: {ok: false, error: validation.error || 'Invalid review data.'},
        };
      }

      // Identify reviewer via signed HTTP-only cookie (mint new one on POST if none exists)
      const ipHash = extractClientIpHash(req.headers);
      let reviewerHash = existingCookie.reviewerHash;
      const responseHeaders: Record<string, string | string[]> = {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      };

      if (method === 'PUT' && !reviewerHash) {
        return {
          statusCode: 401,
          headers: responseHeaders,
          body: {
            ok: false,
            error: 'No existing rating session was found to edit on this browser.',
          },
        };
      }

      if (!reviewerHash) {
        const minted = createSignedReviewerToken();
        reviewerHash = minted.reviewerHash;
        responseHeaders['Set-Cookie'] = buildReviewerSetCookie(minted.rawToken, isHttps);
      }

      // Server-side rate limiting: per user/IP globally & per recipe
      const globalLimit = await checkRateLimit({
        bucketKey: `rev:global:${ipHash}`,
        maxHits: 8,
        windowSeconds: 900, // 15 minutes
      });
      if (!globalLimit.allowed) {
        responseHeaders['Retry-After'] = String(globalLimit.retryAfterSeconds);
        return {
          statusCode: 429,
          headers: responseHeaders,
          body: {
            ok: false,
            error: 'Too many submissions in a short period. Please wait a few minutes and try again.',
          },
        };
      }

      const perRecipeLimit = await checkRateLimit({
        bucketKey: `rev:recipe:${reviewerHash}:${validation.recipeId}`,
        maxHits: 4,
        windowSeconds: 900,
      });
      if (!perRecipeLimit.allowed) {
        responseHeaders['Retry-After'] = String(perRecipeLimit.retryAfterSeconds);
        return {
          statusCode: 429,
          headers: responseHeaders,
          body: {
            ok: false,
            error: 'You have updated this recipe rating too frequently. Please wait a few minutes.',
          },
        };
      }

      if (method === 'POST') {
        const result = await submitNewReview({
          recipeId: validation.recipeId,
          reviewerHash,
          displayName: validation.displayName,
          rating: validation.rating,
          reviewText: validation.reviewText ?? null,
          spamScore: validation.spamScore,
          spamFlags: validation.spamFlags,
        });

        if (!result.ok) {
          return {
            statusCode: 409,
            headers: responseHeaders,
            body: {
              ok: false,
              code: 'DUPLICATE_RATING',
              error: 'You have already rated this recipe. You can edit your existing rating below.',
              existingReview: result.existingReview,
            },
          };
        }

        return {
          statusCode: 201,
          headers: responseHeaders,
          body: {
            ok: true,
            message:
              'Thank you! Your rating has been submitted and is awaiting moderation approval.',
            review: result.review,
          },
        };
      }

      // PUT: Secure update of the reviewer's own existing rating
      const updateResult = await updateExistingReview({
        recipeId: validation.recipeId,
        reviewerHash,
        displayName: validation.displayName,
        rating: validation.rating,
        reviewText: validation.reviewText ?? null,
        spamScore: validation.spamScore,
        spamFlags: validation.spamFlags,
      });

      if (!updateResult.ok) {
        return {
          statusCode: 404,
          headers: responseHeaders,
          body: {
            ok: false,
            error: 'No existing rating found for this recipe to update.',
          },
        };
      }

      return {
        statusCode: 200,
        headers: responseHeaders,
        body: {
          ok: true,
          message:
            'Your updated rating has been saved and submitted for moderation approval.',
          review: updateResult.review,
        },
      };
    }

    return {
      statusCode: 405,
      headers: {Allow: 'GET, POST, PUT', 'Cache-Control': 'no-store'},
      body: {ok: false, error: 'Method not allowed.'},
    };
  } catch (err) {
    return handleUnexpectedError(err);
  }
}

/**
 * Handles GET and POST for /api/admin/auth
 */
export async function handleAdminAuthRequest(
  req: GenericApiRequest,
): Promise<GenericApiResponse> {
  const method = (req.method || 'GET').toUpperCase();
  const baseHeaders: Record<string, string> = {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  };

  try {
    if (method === 'GET') {
      const setupState = await getAdminSetupState();
      const authenticated = verifyAdminBearerHeader(getHeader(req.headers, 'authorization'));
      return {
        statusCode: 200,
        headers: baseHeaders,
        body: {
          ok: true,
          authenticated,
          requiresSetup: setupState.requiresSetup,
          envConfigured: setupState.envConfigured,
        },
      };
    }

    if (method === 'POST') {
      const csrf = verifyCsrfHeaders(req.headers);
      if (!csrf.ok) {
        return {
          statusCode: 403,
          headers: baseHeaders,
          body: {ok: false, error: csrf.reason || 'Forbidden request.'},
        };
      }

      const ipHash = extractClientIpHash(req.headers);
      const authRate = await checkRateLimit({
        bucketKey: `admin:auth:${ipHash}`,
        maxHits: 12,
        windowSeconds: 900,
      });
      if (!authRate.allowed) {
        return {
          statusCode: 429,
          headers: {...baseHeaders, 'Retry-After': String(authRate.retryAfterSeconds)},
          body: {
            ok: false,
            error: 'Too many authentication attempts. Please try again in 15 minutes.',
          },
        };
      }

      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
        string,
        unknown
      >;
      const action = typeof body.action === 'string' ? body.action : 'login';
      const password = typeof body.password === 'string' ? body.password : '';

      if (action === 'setup') {
        const result = await claimInitialAdminPassword(password);
        if (!result.ok) {
          return {
            statusCode: 400,
            headers: baseHeaders,
            body: {ok: false, error: result.error || 'Unable to set admin password.'},
          };
        }
        const session = createAdminBearerToken();
        return {
          statusCode: 201,
          headers: baseHeaders,
          body: {
            ok: true,
            token: session.token,
            expiresAt: session.expiresAt,
            message: 'Admin moderation password configured successfully.',
          },
        };
      }

      const valid = await authenticateAdminPassword(password);
      if (!valid) {
        return {
          statusCode: 401,
          headers: baseHeaders,
          body: {ok: false, error: 'Invalid admin password.'},
        };
      }

      const session = createAdminBearerToken();
      return {
        statusCode: 200,
        headers: baseHeaders,
        body: {
          ok: true,
          token: session.token,
          expiresAt: session.expiresAt,
        },
      };
    }

    return {
      statusCode: 405,
      headers: {...baseHeaders, Allow: 'GET, POST'},
      body: {ok: false, error: 'Method not allowed.'},
    };
  } catch (err) {
    return handleUnexpectedError(err);
  }
}

/**
 * Handles GET, PATCH, DELETE for /api/admin/reviews (protected by Admin Bearer token)
 */
export async function handleAdminReviewsRequest(
  req: GenericApiRequest,
): Promise<GenericApiResponse> {
  const method = (req.method || 'GET').toUpperCase();
  const baseHeaders: Record<string, string> = {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  };

  if (!verifyAdminBearerHeader(getHeader(req.headers, 'authorization'))) {
    return {
      statusCode: 401,
      headers: baseHeaders,
      body: {ok: false, error: 'Unauthorized: Valid admin sign-in required.'},
    };
  }

  try {
    if (method === 'GET') {
      const status = getQueryParam(req.query, 'status') || 'all';
      const recipeId = getQueryParam(req.query, 'recipeId') || undefined;
      const page = Number(getQueryParam(req.query, 'page') || '1') || 1;
      const limit = Number(getQueryParam(req.query, 'limit') || '20') || 20;

      const data = await listAdminReviews({status, recipeId, page, limit});
      return {
        statusCode: 200,
        headers: baseHeaders,
        body: {ok: true, ...data},
      };
    }

    if (method === 'PATCH') {
      const csrf = verifyCsrfHeaders(req.headers);
      if (!csrf.ok) {
        return {
          statusCode: 403,
          headers: baseHeaders,
          body: {ok: false, error: csrf.reason || 'Forbidden request.'},
        };
      }

      const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
        string,
        unknown
      >;
      const id = typeof body.id === 'string' ? body.id.trim() : '';
      const status = typeof body.status === 'string' ? body.status.trim() : '';

      if (!id || !['pending', 'approved', 'rejected', 'hidden'].includes(status)) {
        return {
          statusCode: 400,
          headers: baseHeaders,
          body: {ok: false, error: 'Valid review id and moderation status are required.'},
        };
      }

      const result = await moderateReviewStatus(id, status as ReviewStatus);
      if (!result.ok) {
        return {
          statusCode: 404,
          headers: baseHeaders,
          body: {ok: false, error: 'Review not found.'},
        };
      }

      return {
        statusCode: 200,
        headers: baseHeaders,
        body: {ok: true, review: result.review},
      };
    }

    if (method === 'DELETE') {
      const csrf = verifyCsrfHeaders(req.headers);
      if (!csrf.ok) {
        return {
          statusCode: 403,
          headers: baseHeaders,
          body: {ok: false, error: csrf.reason || 'Forbidden request.'},
        };
      }

      const id = getQueryParam(req.query, 'id').trim();
      if (!id) {
        return {
          statusCode: 400,
          headers: baseHeaders,
          body: {ok: false, error: 'Review id query parameter is required.'},
        };
      }

      const result = await deleteReviewById(id);
      if (!result.ok) {
        return {
          statusCode: 404,
          headers: baseHeaders,
          body: {ok: false, error: 'Review not found.'},
        };
      }

      return {
        statusCode: 200,
        headers: baseHeaders,
        body: {ok: true, deletedId: id, recipeId: result.recipeId},
      };
    }

    return {
      statusCode: 405,
      headers: {...baseHeaders, Allow: 'GET, PATCH, DELETE'},
      body: {ok: false, error: 'Method not allowed.'},
    };
  } catch (err) {
    return handleUnexpectedError(err);
  }
}
