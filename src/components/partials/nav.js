"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function Nav() {
  const param = usePathname();
  return (
    <nav className="flex items-center justify-center text-white gap-3 md:gap-7 mt-10 font-bold text-sm md:text-xl">
      <Link href="/" className={`${param === "/" ? "text-blue-800" : ""}`}>
        Character List
      </Link>
      <Link
        href="/character-location"
        className={`${param === "/character-location" ? "text-blue-800" : ""}`}
      >
        Character by Location
      </Link>
    </nav>
  );
}

export default Nav;
