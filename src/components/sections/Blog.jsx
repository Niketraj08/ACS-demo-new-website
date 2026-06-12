import { motion } from 'framer-motion'
import { HiArrowRight, HiCalendar } from 'react-icons/hi'
import AnimatedSection from '../ui/AnimatedSection'
import SectionHeading from '../ui/SectionHeading'
import { blogPosts } from '../../data/blog'

export default function Blog() {
  return (
    <AnimatedSection id="blog" className="py-20 lg:py-28 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Blog"
          title="Insights & Updates"
          subtitle="Thought leadership on technology, digital strategy, and innovation — static preview cards."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-44 bg-gradient-to-br from-navy-800 to-blue-600 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-display font-bold text-white/10">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-semibold text-white">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                  <HiCalendar className="w-4 h-4" />
                  {post.date}
                  <span className="text-slate-300">•</span>
                  {post.readTime}
                </div>
                <h3 className="font-display font-bold text-navy-900 text-lg leading-snug group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 group-hover:text-blue-600 transition-colors"
                >
                  Read Article
                  <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
