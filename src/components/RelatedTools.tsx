import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_ROUTES } from '../data/navigation';

interface RelatedToolsProps {
  paths: string[];
  heading?: string;
}

export function RelatedTools({
  paths,
  heading = 'Related Calculators & Reference Charts',
}: RelatedToolsProps) {
  const items = paths
    .map((p) => SITE_ROUTES.find((r) => r.path === p))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="related-tools-heading" className="mt-12 border-t border-slate-200 pt-10">
      <h2 id="related-tools-heading" className="text-xl font-semibold tracking-tight text-navy-900">
        {heading}
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            <div>
              <p className="text-xs font-medium text-teal-700">{item.group}</p>
              <h3 className="mt-1.5 text-base font-semibold text-navy-900 group-hover:text-teal-700">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-navy-900 group-hover:text-teal-700">
              <span>Open tool</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
