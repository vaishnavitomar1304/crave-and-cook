import {Link} from 'react-router-dom';
import {ArrowRight, Mail} from 'lucide-react';
import {OFFICIAL_AUTHOR} from '../data/author';

interface AuthorProfileCardProps {
  lang?: 'en' | 'hi';
  className?: string;
}

export function AuthorProfileCard({lang = 'en', className = 'mb-10'}: AuthorProfileCardProps) {
  const isHi = lang === 'hi';
  const bioLines = isHi ? OFFICIAL_AUTHOR.bioLinesHi : OFFICIAL_AUTHOR.bioLines;

  return (
    <section
      id="author"
      aria-label={isHi ? 'लेखक के बारे में' : 'About the Author'}
      className={`rounded-[28px] bg-white dark:bg-[#31123B] border border-[#76127F]/18 dark:border-[#5E286D]/35 shadow-cc-card overflow-hidden ${className}`}
    >
      {/* Subtle purple-pink top accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#4D075B] via-[#76127F] to-[#EC278F]" />

      <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-7">
        {/* Official Author Photograph */}
        <Link
          to={OFFICIAL_AUTHOR.aboutPath}
          aria-label={`Read more about ${OFFICIAL_AUTHOR.name}`}
          className="shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC278F] rounded-full"
        >
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-4 ring-[#F9DDF2] dark:ring-[#5E286D]/80 shadow-md bg-[#FDF6FE] dark:bg-[#190920]">
            <img
              src={OFFICIAL_AUTHOR.photoPath}
              alt={OFFICIAL_AUTHOR.photoAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[50%_18%] group-hover:scale-[1.03] transition-transform duration-300"
            />
          </div>
        </Link>

        {/* Author Details */}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC278F] mb-1.5">
            {isHi ? 'लेखक के बारे में' : 'About the Author'}
          </p>

          <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-[#4D075B] dark:text-[#FDF4FA] leading-tight">
            <Link
              to={OFFICIAL_AUTHOR.aboutPath}
              className="hover:text-[#EC278F] transition-colors"
            >
              {OFFICIAL_AUTHOR.name}
            </Link>
          </h2>

          <p className="text-xs sm:text-sm font-medium text-[#76127F] dark:text-[#F9A8D4] mt-0.5 mb-3.5">
            {isHi ? OFFICIAL_AUTHOR.roleHi : OFFICIAL_AUTHOR.roleCard}
          </p>

          <div className="space-y-1 text-sm text-[#3F2A44] dark:text-[#E9D1EE] leading-relaxed mb-4">
            {bioLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center gap-3 sm:gap-5 pt-3 border-t border-[#76127F]/12 dark:border-[#5E286D]/30">
            <Link
              to={OFFICIAL_AUTHOR.aboutPath}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#76127F] dark:text-[#F9A8D4] hover:text-[#EC278F] transition-colors"
            >
              {isHi ? 'CRAVE & COOK के बारे में और पढ़ें' : 'Read More About CRAVE & COOK'}
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>

            <a
              href={OFFICIAL_AUTHOR.mailto}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4D075B] dark:text-[#FDF4FA] hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors break-all"
            >
              <Mail className="w-3.5 h-3.5 text-[#EC278F] shrink-0" aria-hidden="true" />
              <span>
                <span className="text-[#795D7B] dark:text-[#D9BEDF]">
                  {isHi ? 'ईमेल: ' : 'Email: '}
                </span>
                {OFFICIAL_AUTHOR.email}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
