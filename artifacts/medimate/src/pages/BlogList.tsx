import { Layout } from "@/components/layout/Layout";
import { useGetBlogs } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { BookOpen, Clock, ChevronRight, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function BlogList() {
  const { data: blogs, isLoading } = useGetBlogs();

  return (
    <Layout>
      <div className="bg-primary/5 py-16 border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Health & Wellness Blog</h1>
          <p className="text-lg text-muted-foreground">
            Expert articles, healthy living tips, and medical insights to help you live your best life.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : !blogs || blogs.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No articles available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, i) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Link href={`/blogs/${blog.id}`} className="block h-full group">
                  <Card className="rounded-2xl border-border/50 shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300 h-full flex flex-col overflow-hidden bg-white">
                    <div className="aspect-[16/9] relative overflow-hidden bg-muted">
                      {blog.imageUrl ? (
                        <img 
                          src={blog.imageUrl} 
                          alt={blog.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-primary/10">
                          <BookOpen className="w-12 h-12 text-primary/30" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                          {blog.category}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center text-xs text-muted-foreground mb-3 gap-4 font-medium">
                        <span>{format(new Date(blog.publishedAt), 'MMM d, yyyy')}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {blog.readTime}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                        {blog.summary}
                      </p>
                      <div className="mt-auto flex items-center text-sm font-semibold text-primary">
                        Read Article <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
