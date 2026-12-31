import type {IncomingMessage, ServerResponse} from 'http';
import {handleAdminReviewsRequest} from '../../src/server/reviewsHandlers';

type VercelRequest = IncomingMessage & {
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
};

type VercelResponse = ServerResponse & {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
};

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  const result = await handleAdminReviewsRequest({
    method: req.method,
    headers: req.headers as Record<string, string | string[] | undefined>,
    query: req.query,
    body: req.body,
  });

  for (const [key, value] of Object.entries(result.headers)) {
    res.setHeader(key, value);
  }
  res.status(result.statusCode).json(result.body);
}
