import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getServicesForPost } from '@/data/servicePages';

// "Свързани услуги" box at the end of every blog article (server component).
// The service the article is about comes first and is highlighted.
const BlogRelatedServices = ({ post }) => {
  const [main, other] = getServicesForPost(post);
  const cards = [
    { ...main, primary: true },
    { ...other, primary: false },
  ];

  return (
    <aside className="mt-14 pt-10 border-t border-slate-100" data-testid="blog-related-services">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">Свързани услуги</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map(({ title, description, href, Icon, primary }) => (
          <article
            key={href}
            className={`rounded-2xl p-6 flex flex-col card-hover ${
              primary
                ? 'bg-gradient-to-br from-[#2E4A91] to-[#243b75] text-white'
                : 'bg-slate-50 border border-slate-100'
            }`}
            data-testid={`blog-service-${href.replace(/\//g, '')}`}
          >
            <div className="flex items-center justify-between mb-5">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  primary ? 'bg-white/10' : 'bg-[#2E4A91]/10'
                }`}
              >
                <Icon className={`w-6 h-6 ${primary ? 'text-[#2ED573]' : 'text-[#2E4A91]'}`} aria-hidden="true" />
              </div>
              {primary && (
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2ED573]">
                  По темата на статията
                </span>
              )}
            </div>
            <h3 className={`text-xl font-bold mb-2 ${primary ? 'text-white' : 'text-[#2E4A91]'}`}>
              <Link href={href} className="hover:text-[#2ED573] transition-colors">
                {title}
              </Link>
            </h3>
            <p className={`mb-5 flex-grow leading-relaxed ${primary ? 'text-white/85' : 'text-slate-600'}`}>
              {description}
            </p>
            <Link
              href={href}
              className={`mt-auto inline-flex items-center gap-2 font-semibold transition-colors ${
                primary ? 'text-white hover:text-[#2ED573]' : 'text-[#2E4A91] hover:text-[#2ED573]'
              }`}
            >
              Научете повече <ArrowRight className="w-4 h-4" />
            </Link>
          </article>
        ))}
      </div>
    </aside>
  );
};

export default BlogRelatedServices;
