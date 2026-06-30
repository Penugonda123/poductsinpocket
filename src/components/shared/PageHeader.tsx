import Link from "next/link";
import { ChevronRight } from "lucide-react";

type PageHeaderProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  image?: string;
};

export function PageHeader({ title, eyebrow, description, image }: PageHeaderProps) {
  return (
    <section
      className="relative isolate overflow-hidden border-b py-16 sm:py-20"
      style={{
        borderColor: "var(--border)",
        backgroundImage: image
          ? `linear-gradient(90deg, rgba(13,22,15,0.82), rgba(13,22,15,0.42)), url(${image})`
          : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {!image ? <div className="absolute inset-0 -z-10 bg-hero-glow" /> : null}
      <div className="container-page">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm">
          <Link
            href="/"
            className={image ? "text-white/80 hover:text-white" : "text-muted hover:text-leaf-700"}
          >
            Home
          </Link>
          <ChevronRight className={image ? "h-4 w-4 text-white/60" : "h-4 w-4 text-muted"} />
          <span className={image ? "text-white" : "text-foreground"}>{title}</span>
        </nav>
        {eyebrow ? (
          <p className={image ? "text-sm font-semibold text-limegold" : "text-sm font-semibold text-leaf-700 dark:text-leaf-300"}>
            {eyebrow}
          </p>
        ) : null}
        <h1 className={image ? "mt-3 max-w-3xl text-4xl font-black text-white sm:text-5xl" : "mt-3 max-w-3xl text-4xl font-black sm:text-5xl"}>
          {title}
        </h1>
        {description ? (
          <p className={image ? "mt-5 max-w-2xl text-base leading-7 text-white/82" : "mt-5 max-w-2xl text-base leading-7 text-muted"}>
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
