import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PAGE_SEO } from '../data/seoMeta';

interface BreadcrumbsProps {
  path: string;
}

export function Breadcrumbs({ path }: BreadcrumbsProps) {
  const meta = PAGE_SEO[path];
  if (!meta || meta.breadcrumbs.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2.5 text-xs text-slate-600 sm:px-6">
        {meta.breadcrumbs.map((crumb, index) => {
          const isLast = index === meta.breadcrumbs.length - 1;
          return (
            <div key={crumb.path} className="flex items-center gap-2 whitespace-nowrap shrink-0">
              {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
              {isLast ? (
                <span className="font-medium text-navy-900" aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link
                  to={crumb.path}
                  className="hover:text-teal-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  {crumb.name}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
