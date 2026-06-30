import { Code2, Database, KeyRound, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { apiEndpoints } from "@/lib/data";

export const metadata = {
  title: "API Documentation",
  description: "products in pocket API endpoints for auth, products, cart, checkout, orders, reviews, admin, and chatbot."
};

export default function ApiDocsPage() {
  return (
    <>
      <PageHeader title="API Documentation" eyebrow="Backend contracts" description="Mock Next.js API routes ready to connect with Node.js, Express.js, PostgreSQL/MySQL, JWT, and Google OAuth." />
      <section className="container-page py-16">
        <div className="grid gap-5 md:grid-cols-4">
          {[
            [KeyRound, "JWT Authentication", "Access + refresh token contract"],
            [ShieldCheck, "Security", "bcrypt, OTP, HTTPS, RBAC notes"],
            [Database, "Database Ready", "PostgreSQL/MySQL schema-friendly data"],
            [Code2, "Deployment", "Frontend Vercel, backend Render/Railway"]
          ].map(([Icon, title, text]) => (
            <article key={String(title)} className="surface rounded-md border p-5">
              <Icon className="h-6 w-6 text-leaf-700 dark:text-leaf-300" />
              <h2 className="mt-4 font-black">{String(title)}</h2>
              <p className="mt-2 text-sm text-muted">{String(text)}</p>
            </article>
          ))}
        </div>
        <div className="surface mt-8 overflow-hidden rounded-md border shadow-line">
          <div className="border-b p-5" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-2xl font-black">Available API Routes</h2>
          </div>
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {apiEndpoints.map((endpoint) => (
              <div key={`${endpoint.method}-${endpoint.path}`} className="grid gap-3 p-5 lg:grid-cols-[110px_1fr_1.4fr]">
                <span className="w-fit rounded-full bg-leaf-100 px-3 py-1 text-xs font-black text-leaf-800 dark:bg-leaf-900 dark:text-leaf-100">{endpoint.method}</span>
                <code className="text-sm font-bold">{endpoint.path}</code>
                <p className="text-sm leading-6 text-muted">{endpoint.description}{endpoint.body ? ` Body: ${endpoint.body}` : ""}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
