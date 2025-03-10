"use client";

import { useMemo } from "react";
import { BookCallButton } from "@/components/ui/BookCallModal";
import { BlogPost } from "@/data/content";

interface BlogDetailClientProps {
  post: BlogPost;
}

export default function BlogDetailClient({ post }: BlogDetailClientProps) {
  // Memoize the HTML conversion to prevent unnecessary recalculations
  const htmlContent = useMemo(() => markdownToHtml(post.content), [post.content]);
  
  // Function to convert Markdown to HTML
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

  return (
    <>
      <div 
        className="prose prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />

      {/* Add CTA button below content if showCTA is true */}
      {post.showCTA && (
        <div className="mt-8 mb-6 flex justify-center md:justify-start">
          <BookCallButton 
            className="rounded-lg" 
            text="BOOK A FREE STRATEGY CALL"
            variant="amber"
          />
        </div>
      )}
    </>
  );
}
