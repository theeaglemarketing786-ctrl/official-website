import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/content";
import { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Spotlight from "@/components/ui/Spotlight";
import { GetStaticPropsContext } from "next"; // Ensure GetStaticPropsContext is imported

// Function to convert Markdown headers to HTML (simple version)
function markdownToHtml(markdown: string) {
  let html = markdown;

  // Convert headers
  html = html.replace(/^# (.*$)/gm, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>');
  html = html.replace(/^## (.*$)/gm, '<h2 class="text-2xl font-bold mt-6 mb-3">$1</h2>');
  html = html.replace(/^### (.*$)/gm, '<h3 class="text-xl font-semibold mt-5 mb-2">$1</h3>');
  
  // Convert bold text
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-amber-500">$1</strong>');
  
  // Convert lists
  html = html.replace(/^\- (.*$)/gm, '<li class="ml-6 list-disc">$1</li>');
  html = html.replace(/^([0-9]+)\. (.*$)/gm, '<li class="ml-6 list-decimal">$2</li>');
  
  // Convert paragraphs (any line that doesn't start with < and has content)
  html = html.replace(/^(?!<)(.+$)/gm, '<p class="mb-4 text-gray-300">$1</p>');
  
  // Clean up extra paragraph tags around lists
  html = html.replace(/<p class="mb-4 text-gray-300"><li/g, '<li');
  html = html.replace(/<\/li><\/p>/g, '</li>');
  
  // Group list items
  html = html.replace(/(<li class="ml-6 list-disc">.*<\/li>)+/g, '<ul class="mb-4">$&</ul>');
  html = html.replace(/(<li class="ml-6 list-decimal">.*<\/li>)+/g, '<ol class="mb-4">$&</ol>');

  return html;
}

// TypeScript interface for params
type PageParams = {
  slug: string;
};

// Next.js 15 compliant metadata generation
export async function generateMetadata({ 
  params 
}: { 
  params: PageParams 
}): Promise<Metadata> {
  const post = blogPosts.find((post) => post.slug === params.slug);
  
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

// Next.js 15 compliant page component
export default function BlogDetailPage({ params }: GetStaticPropsContext<{ slug: string }> ) {
  if (!params) {
    notFound();
  }

  const post = blogPosts.find((post) => post.slug === params.slug);
  
  if (!post) {
    notFound();
  }
  
  // Find previous and next posts for navigation
  const currentIndex = blogPosts.findIndex((p) => p.slug === post.slug);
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
        
        {/* Post content */}
        <div 
          className="prose prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
        />
        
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
