import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'
import { getBlogPosts } from '../utils/blogUtils'

const Blog: React.FC = () => {
  const posts = getBlogPosts()

  return (
    <div className="pt-20 pb-20 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-gradient">Blog</span>
        </h1>
        <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
          Artículos sobre desarrollo web, tecnologías y mejores prácticas
        </p>
      </motion.div>

      {posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-foreground/60 text-lg mb-4">
            No hay artículos disponibles aún.
          </p>
          <p className="text-foreground/40">
            Los artículos se cargan desde archivos Markdown en la carpeta{' '}
            <code className="bg-background/50 px-2 py-1 rounded">src/content/blog</code>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/blog/${post.slug}`}>
                <div className="glass rounded-xl p-6 h-full transition-all hover:bg-white/15 hover:scale-105 cursor-pointer">
                  <h2 className="text-xl font-bold mb-3 hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-foreground/70 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-foreground/60">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      {post.readTime}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  )
}

export default Blog
