import {Link} from 'react-router-dom';
import {ChevronRight} from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({items}: {items: BreadcrumbItem[]}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#79543D] dark:text-[#C8C5B9]">
        <li>
          <Link
            to="/"
            className="hover:text-[#354B3C] dark:hover:text-[#FFF7EB] transition-colors underline-offset-4 hover:underline"
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            {item.to && idx < items.length - 1 ? (
              <Link
                to={item.to}
                className="hover:text-[#354B3C] dark:hover:text-[#FFF7EB] transition-colors underline-offset-4 hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-[#354B3C] dark:text-[#FFF7EB]">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
