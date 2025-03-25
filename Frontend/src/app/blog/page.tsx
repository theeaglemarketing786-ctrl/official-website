import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/content";
import { Metadata } from "next";
// import Spotlight from "@/components/ui/Spotlight";

export const metadata: Metadata = {
  title: "Blog | Eagle Marketing",
  description: "Insights and strategies for effective email marketing and lead generation",
};

export default function BlogPage() {
  return (
    <main className="container relative  bg-black rounded-b-2xl min-h-screen mx-auto px-4 py-12 md:py-20">
      {/* <Spotlight /> */}
      
      <section className="max-w-6xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Blog</h1>
        <p className="text-xl text-gray-400 mb-12">
          Insights and strategies for effective marketing
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link 
              href={`/blog/${post.slug}`} 
              key={post.id}
              className="group"
            >
              <article className="bg-black bg-opacity-30 rounded-lg overflow-hidden border border-gray-800 hover:border-amber-500/50 transition-all duration-300 h-full flex flex-col">
                <div className="relative h-48 w-full">
                  <Image
                    src={post.coverImage || "/blog-placeholder.jpg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-4 flex items-center">
                    <span className="text-sm text-gray-400">{post.date}</span>
                    <span className="mx-2 text-gray-600">•</span>
                    <span className="text-sm text-amber-500">{post.tags[0]}</span>
                  </div>
                  <h2 className="text-xl font-bold mb-3 group-hover:text-amber-500 transition-colors duration-200">
                    {post.title}
                  </h2>
                  <p className="text-gray-300 mb-4 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center mt-auto">
                    <div className="w-8 h-8 rounded-full overflow-hidden relative mr-3">
                      <Image
                        src={post.author.image}
                        alt={post.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-sm text-gray-400">{post.author.name}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
