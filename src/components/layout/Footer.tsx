import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <Link href="/" className="text-xl font-bold">🖊 InkWell</Link>
            <p className="mt-2 text-sm text-gray-500 max-w-xs">
              A personal blog about technology, design, and everything in between.
            </p>
          </div>
          <div className="flex space-x-6 text-sm text-gray-500">
            <Link href="https://twitter.com" className="hover:text-indigo-600">Twitter</Link>
            <Link href="https://github.com" className="hover:text-indigo-600">GitHub</Link>
            <Link href="/rss" className="hover:text-indigo-600">RSS</Link>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} InkWell. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
