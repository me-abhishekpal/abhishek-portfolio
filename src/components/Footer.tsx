import Link from "next/link";
import { profile } from "@/data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/10 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-text-muted">
          © {currentYear} {profile.name}
        </p>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium text-text-heading">
              Elsewhere
            </span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-muted hover:text-primary transition-colors link-underline"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-muted hover:text-primary transition-colors link-underline"
            >
              GitHub
            </a>
          </div>

          <Link
            href="/contact"
            className="text-sm font-medium text-primary hover:text-text-heading transition-colors link-underline"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
