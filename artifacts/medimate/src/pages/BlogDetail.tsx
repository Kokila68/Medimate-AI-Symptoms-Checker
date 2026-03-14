import { Layout } from "@/components/layout/Layout";
import { useGetBlog } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Clock, ArrowLeft, Loader2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: blog, isLoading, error } = useGetBlog(Number(id));

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center py-32">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (error || !blog) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center max-w-xl">
          <h2 className="text-2xl font-bold mb-4">Article not found</h2>
          <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist or has been removed.</p>
          <Link href="/blogs">
            <Button>Return to Blog</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="pb-24">
        {/* Header Hero */}
        <div className="bg-white border-b border-border/50 pt-16 pb-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <Link href="/blogs" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to all articles
            </Link>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-block bg-primary/10 text-primary font-bold text-sm px-3 py-1 rounded-full mb-4">
                {blog.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
                {blog.title}
              </h1>
              
              <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-6 font-medium">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(blog.publishedAt), 'MMMM d, yyyy')}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {blog.readTime}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Featured Image */}
        {blog.imageUrl && (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl -mt-6 relative z-10 mb-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.6, delay: 0.2 }}
              className="aspect-[21/9] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/20"
            >
              <img 
                src={blog.imageUrl} 
                alt={blog.title} 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        )}

        {/* Content */}
        <div className={`container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl ${!blog.imageUrl ? 'pt-12' : ''}`}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.3 }}
            className="prose prose-lg md:prose-xl max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-2xl"
          >
            {/* Extremely simple markdown rendering for the demo. In a real app use react-markdown */}
            {blog.content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('## ')) {
                return <h2 key={i}>{paragraph.replace('## ', '')}</h2>;
              }
              if (paragraph.startsWith('### ')) {
                return <h3 key={i}>{paragraph.replace('### ', '')}</h3>;
              }
              if (paragraph.startsWith('- ')) {
                return (
                  <ul key={i}>
                    {paragraph.split('\n').map((item, j) => (
                      <li key={j}>{item.replace('- ', '')}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={i}>{paragraph}</p>;
            })}
          </motion.div>

          <div className="mt-16 pt-8 border-t border-border/50 text-center">
            <h3 className="text-xl font-bold mb-4">Share this article</h3>
            <div className="flex justify-center gap-4">
              <Button variant="outline" className="rounded-full">Copy Link</Button>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
