# InkWell Blog CMS

A modern, secure, and full-featured Blog/CMS platform built with Next.js 15, Prisma, and NextAuth.

## Features

- **Next.js 15 (App Router)**: Utilizing the latest React and Next.js features.
- **Authentication**: Secure authentication using NextAuth.js.
- **Role-Based Access Control**: Built-in Admin and User roles.
- **Secure File Uploads**: Robust file validation and secure storage.
- **Modern UI**: Styled with Tailwind CSS and Radix UI primitives.
- **Database**: PostgreSQL with Prisma ORM and Row-Level Security (RLS).
- **Markdown Support**: Full Markdown editing and rendering with sanitization.
- **Responsive Design**: Optimized for all devices.
- **SEO Ready**: Dynamic meta tags and optimized performance.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Auth**: [NextAuth.js (v5 Beta)](https://authjs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Markdown**: [react-markdown](https://github.com/remarkjs/react-markdown)

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/inkwell-blog-cms.git
   cd inkwell-blog-cms
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your details.
   ```bash
   cp .env.example .env
   ```

4. Run database migrations:
   ```bash
   npx prisma migrate dev
   ```

5. (Optional) Seed the database:
   ```bash
   npm run prisma db seed
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Security Features

This project was built with security in mind:
- **Row Level Security (RLS)**: Database-level access control.
- **Input Validation**: Strict schema validation using Zod.
- **XSS Protection**: Sanitized Markdown rendering.
- **File Security**: Strict MIME type and magic byte validation for uploads.
- **CSRF Protection**: Handled by NextAuth.js.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.