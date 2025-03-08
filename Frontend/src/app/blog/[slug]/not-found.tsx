import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container bg-[#110101] rounded-b-2xl min-h-screen mx-auto px-4 py-12 md:py-20 flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-8">Blog Post Not Found</h1>
      <p className="text-xl text-gray-400 mb-8 max-w-md">
        Sorry, the blog post you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/blog">
        <Button variant="primary">Return to Blog</Button>
      </Link>
    </div>
  );
}
