import React from "react";
import Link from "next/link";
import Image from "next/image";

function Navbar() {
    return (
    <nav className="p-5 bg-amber-500 ">
        
        <ul className="flex gap-10 items-center">
          <li>
            <Image src="/1.jpg" width={50} height={20} alt="thapa" className="rounded-full" />
          </li>
        <li>
          <Link href="/" className="text-white font-semibold hover:underline">
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="text-white font-semibold hover:underline"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/projects"
            className="text-white font-semibold hover:underline"
          >
            Projects
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="text-white font-semibold hover:underline"
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;

