import Link from "next/link";
import { profile } from "@/data/profile";
import { SocialLinks } from "./ui";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row md:px-8">
        <div className="text-center md:text-left">
          <p className="font-display font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-dim">
            © {new Date().getFullYear()} · {profile.location.split(",")[0]}, Sri Lanka ·{" "}
            <Link href="/contact" className="text-muted underline-offset-4 hover:text-white hover:underline">
              Get in touch
            </Link>
          </p>
        </div>
        <SocialLinks size="sm" />
      </div>
    </footer>
  );
}
