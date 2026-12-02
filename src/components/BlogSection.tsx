import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ArrowRight, X, Calendar, Clock } from 'lucide-react';
import { Language } from '../types';
import { BLOG_POSTS, BlogPost } from '../data/blog';
import { TRANSLATIONS } from '../data/i18n';

interface BlogSectionProps {
  lang: Language;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[lang][key] || key;
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const uniqueCategories = Array.from(new Set(BLOG_POSTS.map((p) => p.category[lang])));
  const visiblePosts =
    selectedCategory === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category[lang] === selectedCategory);

  return (
    <section
      id="blog-section"
      className="py-10 lg:py-16 bg-[#FFFCF7]/84 backdrop-blur-md border-b border-[#5C5346]/15 transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Category Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold tracking-wider flex items-center gap-1.5 flag-accent-text">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{t('blog.badge')} · {BLOG_POSTS.length} articles</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2D2821] tracking-tight [text-wrap:balance]">
              {t('blog.title')}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5346] leading-relaxed">
              {t('blog.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#AFD5AA]/25 border border-[#5C5346]/15 rounded-lg shrink-0">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#FFFCF7] text-[#2D2821] shadow-xs font-semibold'
                  : 'text-[#5C5346] hover:text-[#2D2821]'
              }`}
            >
              {t('filter.all')}
            </button>
            {uniqueCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#FFFCF7] text-[#2D2821] shadow-xs font-semibold'
                    : 'text-[#5C5346] hover:text-[#2D2821]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-[#FFFCF7] rounded-xl border border-[#5C5346]/15 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
            >
              <div>
                <div className="relative aspect-16/10 bg-[#F4F1EA] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[#5C5346]">
                    <span className="font-semibold flag-accent-text">{post.category[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime[lang]}</span>
                  </div>

                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[#2D2821] leading-snug group-hover:opacity-80 transition-opacity">
                    {post.title[lang]}
                  </h3>

                  <p className="text-xs text-[#5C5346] line-clamp-3 leading-relaxed">
                    {post.excerpt[lang]}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-[#5C5346]/10 flex items-center justify-between text-xs font-semibold">
                <span className="flag-accent-text">{t('blog.readMore')}</span>
                <ArrowRight className="w-3.5 h-3.5 flag-accent-text group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-50 bg-[#23201B]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] bg-[#FFFCF7] rounded-2xl shadow-2xl border border-[#5C5346]/20 overflow-hidden flex flex-col my-auto"
            >
              <div className="relative h-48 sm:h-60 bg-[#F4F1EA] shrink-0">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedPost(null)}
                  aria-label={t('blog.closeArticle')}
                  className="absolute top-3 right-3 p-2 rounded-full bg-[#FFFCF7]/95 hover:bg-[#FFFCF7] text-[#2D2821] shadow-md cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-8 overflow-y-auto space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C5346]">
                  <span className="font-bold tracking-wider flag-accent-text">
                    {selectedPost.category[lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedPost.date}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedPost.readTime[lang]}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2D2821] leading-tight">
                  {selectedPost.title[lang]}
                </h3>

                <div className="space-y-3.5 text-sm sm:text-base text-[#5C5346] leading-relaxed pt-1">
                  {selectedPost.content[lang].map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="px-5 sm:px-8 py-4 bg-[#AFD5AA]/20 border-t border-[#5C5346]/15 flex justify-end shrink-0">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-5 py-2.5 text-xs font-semibold rounded-lg flag-accent-btn cursor-pointer"
                >
                  {t('blog.closeArticle')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
