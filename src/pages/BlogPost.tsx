import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { getBlogPost, getBlogPosts } from '../utils/blogUtils'

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getBlogPost(slug) : null
  const allPosts = getBlogPosts()

  if (!post) {
    return (
      <div className="pt-20 pb-20 container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Artículo no encontrado</h1>
        <p className="text-foreground/70 mb-8">
          El artículo que buscas no existe o ha sido eliminado.
        </p>
        <Link
          to="/blog"
          className="text-accent hover:underline"
        >
          Volver al blog
        </Link>
      </div>
    )
  }

  // Encontrar el índice del post actual para navegación
  const currentIndex = allPosts.findIndex((p) => p.slug === slug)
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null

  return (
    <article className="pt-20 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            Volver al blog
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-foreground/60 mb-8">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              {post.readTime}
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-invert prose-lg max-w-none"
        >
          <ReactMarkdown
            components={{
              code({ node, inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '')
                return !inline && match ? (
                  <SyntaxHighlighter
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                    {...props}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                )
              },
            }}
          >
            {post.content}
          </ReactMarkdown>
        </motion.div>

        {/* Navigation */}
        {(prevPost || nextPost) && (
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4">
            {prevPost && (
              <Link
                to={`/blog/${prevPost.slug}`}
                className="glass rounded-lg p-4 hover:bg-white/15 transition-all group"
              >
                <div className="text-sm text-foreground/60 mb-1">Anterior</div>
                <div className="font-semibold group-hover:text-accent transition-colors">
                  {prevPost.title}
                </div>
              </Link>
            )}
            {nextPost && (
              <Link
                to={`/blog/${nextPost.slug}`}
                className="glass rounded-lg p-4 hover:bg-white/15 transition-all group ml-auto text-right"
              >
                <div className="text-sm text-foreground/60 mb-1">Siguiente</div>
                <div className="font-semibold group-hover:text-accent transition-colors">
                  {nextPost.title}
                </div>
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default BlogPost
