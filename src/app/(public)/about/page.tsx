export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">About InkWell</h1>
      <div className="prose prose-lg dark:prose-invert">
        <p>
          Welcome to <strong>InkWell</strong>, a personal blog dedicated to exploring the ever-evolving world of 
          technology, design, and web development.
        </p>
        <p>
          This blog was built with the latest modern web technologies, including 
          Next.js 14/15, TypeScript, Prisma, and Tailwind CSS. It serves as a 
          demonstration of building a full-stack application with a clean, 
          functional, and aesthetic user interface.
        </p>
        <h2>Our Mission</h2>
        <p>
          Our mission is to share high-quality content that helps developers and designers
          stay informed about the latest trends, best practices, and innovative solutions
          in the tech industry.
        </p>
        <h2>The Tech Stack</h2>
        <ul>
          <li><strong>Next.js:</strong> The power of React Server Components and optimized routing.</li>
          <li><strong>TypeScript:</strong> Type safety for a more reliable codebase.</li>
          <li><strong>Prisma:</strong> Modern ORM for seamless database interactions.</li>
          <li><strong>Tailwind CSS:</strong> Utility-first styling for beautiful, responsive designs.</li>
          <li><strong>Markdown:</strong> Clean and efficient content creation.</li>
        </ul>
      </div>
    </div>
  );
}
