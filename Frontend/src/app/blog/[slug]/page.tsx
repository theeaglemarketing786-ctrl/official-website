import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/content";
import { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Spotlight from "@/components/ui/Spotlight";
import BlogDetailClient from "./page-client";

// Define params as a Promise to match Next.js 15's expectations
type Params = Promise<{ slug: string }>;

// Update the metadata function to properly handle Promise params
export async function generateMetadata({ 
  params 
}: { 
  params: Params 
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((post) => post.slug === slug);
  
  if (!post) {
    return {
      title: "Blog Post Not Found | Eagle Marketing",
      description: "The requested blog post could not be found."
    };
  }
  
  return {
    title: `${post.title} | Eagle Marketing Blog`,
    description: post.excerpt
  };
}

// Update the page component to handle Promise params
export default async function BlogDetailPage({ 
  params 
}: { 
  params: Params 
}) {
  const { slug } = await params;
  const post = blogPosts.find((post) => post.slug === slug);
  
  if (!post) {
    notFound();
  }
  
  // Find previous and next posts for navigation
  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <main className="container bg-[#110101] rounded-b-2xl min-h-screen mx-auto px-4 py-12 md:py-20">
      <Spotlight />
      
      <article className="max-w-4xl mx-auto">
        {/* Breadcrumb navigation */}
        <div className="mb-8">
          <nav className="flex text-sm">
            <Link href="/blog" className="text-amber-500 hover:text-amber-400">
              Blog
            </Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-400 truncate">{post.title}</span>
          </nav>
        </div>
        
        {/* Post header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">{post.title}</h1>
          
          <div className="flex items-center mb-8">
            <div className="mr-4 w-10 h-10 rounded-full overflow-hidden relative">
              <Image
                src={post.author.image}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-medium">{post.author.name}</p>
              <p className="text-sm text-gray-400">
                Published on {post.date} • {post.tags[0]}
              </p>
            </div>
          </div>
        </header>
        
        {/* Featured image */}
        <div className="relative w-full h-[400px] mb-10 rounded-lg overflow-hidden">
          <Image
            src={post.coverImage || "/blog-placeholder.jpg"}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>
        
        {/* Post content using client component with entire post */}
        <BlogDetailClient post={post} />
        
        {/* Tags */}
        <div className="mt-12 mb-8">
          <h3 className="text-lg font-semibold mb-3">Tags:</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span 
                key={tag} 
                className="px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        {/* Post navigation */}
        <div className="border-t border-gray-800 pt-8 mt-10">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            {prevPost ? (
              <Link 
                href={`/blog/${prevPost.slug}`}
                className="flex items-center group p-4 rounded-lg border border-gray-800 hover:border-amber-500/50 transition-colors"
              >
                <ChevronLeft className="mr-2 w-5 h-5 text-amber-500" />
                <div>
                  <p className="text-sm text-gray-400">Previous Post</p>
                  <p className="font-medium group-hover:text-amber-500 transition-colors">{prevPost.title}</p>
                </div>
              </Link>
            ) : <div />}
            
            {nextPost && (
              <Link 
                href={`/blog/${nextPost.slug}`}
                className="flex items-center justify-end group p-4 rounded-lg border border-gray-800 hover:border-amber-500/50 transition-colors"
              >
                <div className="text-right">
                  <p className="text-sm text-gray-400">Next Post</p>
                  <p className="font-medium group-hover:text-amber-500 transition-colors">{nextPost.title}</p>
                </div>
                <ChevronRight className="ml-2 w-5 h-5 text-amber-500" />
              </Link>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
