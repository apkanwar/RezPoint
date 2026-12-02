import Link from "next/link";
import { OPERATOR } from "@/docs/legal";

// One line: who runs the site on the left, the Privacy Policy on the right.
export default function SiteFooter() {
  return (
    <footer className="h-14 border-t border-black/[0.07] font-dText text-[13px] text-[#3a4a6b]">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-6 md:px-14">
        <p>
          © {new Date().getFullYear()} {OPERATOR}
        </p>
        <Link href="/privacy" className="font-medium hover:text-eazy-main-100">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
