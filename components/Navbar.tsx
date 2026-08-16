"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto relative flex items-center px-8 py-5">

  {/* Logo */}
  {/* <h1 className="text-2xl font-bold">
    Akshay Baburaj<span className="text-cyan-400">.</span>
  </h1> */}

  {/* Center Navigation */}
  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-10 text-gray-300 font-medium">

    <Link href="#about" className="hover:text-cyan-400 transition">
      About
    </Link>

    <Link href="#skills" className="hover:text-cyan-400 transition">
      Skills
    </Link>

    <Link href="#experience" className="hover:text-cyan-400 transition">
      Experience
    </Link>

    <Link href="#projects" className="hover:text-cyan-400 transition">
      Projects
    </Link>

    <Link href="#contact" className="hover:text-cyan-400 transition">
      Contact
    </Link>

  </div>

</div>
    </motion.nav>
  );
}