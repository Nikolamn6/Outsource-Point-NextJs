import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { getPostBySlug } from '@/data/blogData';
import { unsplashSrcSet } from '@/lib/images';

// "Свързани услуги" section: the other service + related blog articles (server component).
const RelatedServices = ({ service, postSlugs = [], className = 'bg-slate-50' }) => {
  const posts = postSlugs.map(getPostBySlug).filter(Boolean);
  const { Icon } = service;

  return (
    <section className={`section-padding ${className}`} data-testid="related-services">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-[#2ED573] uppercase tracking-wider">Разгледайте още</span>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl mt-3 section-title-center">
            Свързани услуги
          </h2>
          <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            Разгледайте и другата ни услуга, както и полезни статии от блога по темата.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* The other service */}
          <article
            className="bg-gradient-to-br from-[#2E4A91] to-[#243b75] rounded-2xl p-8 text-white card-hover flex flex-col"
            data-testid="related-service-card"
          >
            <div className="w-14 h-14 mb-6 rounded-xl bg-white/10 flex items-center justify-center">
              <Icon className="w-7 h-7 text-[#2ED573]" aria-hidden="true" />
            </div>
            <span className="text-xs font-semibold text-[#2ED573] uppercase tracking-wider mb-3">Услуга</span>
            <h3 className="text-2xl font-bold mb-3">
              <Link href={service.href} className="hover:text-[#2ED573] transition-colors">
                {service.title}
              </Link>
            </h3>
            <p className="text-white/85 leading-relaxed mb-6 flex-grow">{service.description}</p>
            <Link
              href={service.href}
              className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#2ED573] transition-colors mt-auto"
              data-testid="related-service-link"
            >
              Научете повече <ArrowRight className="w-4 h-4" />
            </Link>
          </article>

          {/* Related blog articles */}
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden card-hover flex flex-col"
              data-testid={`related-post-${post.slug}`}
            >
              <Link href={`/blog/${post.slug}/`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                <img
                  src={post.image}
                  srcSet={unsplashSrcSet(post.image)}
                  sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
                  alt={post.title}
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-44 object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-3 text-xs">
                  <span className="font-semibold text-[#2ED573] uppercase tracking-wider">
                    Блог · {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#2E4A91] mb-3 leading-snug">
                  <Link href={`/blog/${post.slug}/`} className="hover:text-[#2ED573] transition-colors">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-slate-600 mb-5 flex-grow line-clamp-3">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}/`}
                  className="text-[#2E4A91] font-medium flex items-center gap-2 hover:text-[#2ED573] transition-colors mt-auto"
                >
                  Прочетете повече <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedServices;
