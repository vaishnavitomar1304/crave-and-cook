import {Link} from 'react-router-dom';
import {ChevronRight} from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({items}: {items: BreadcrumbItem[]}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
        <li>
          <Link
            to="/"
            className="hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors underline-offset-4 hover:underline"
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 opacity-60 text-[#76127F] dark:text-[#F9A8D4]" aria-hidden="true" />
            {item.to && idx < items.length - 1 ? (
              <Link
                to={item.to}
                className="hover:text-[#EC278F] dark:hover:text-[#F9A8D4] transition-colors underline-offset-4 hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-[#4D075B] dark:text-[#FDF4FA]">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
