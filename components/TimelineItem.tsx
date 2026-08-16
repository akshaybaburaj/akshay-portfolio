"use client";

import { motion } from "framer-motion";

export default function TimelineItem({
  item,
  index,
}: any) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -80 : 80,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-16 flex ${
        index % 2 === 0
          ? "justify-start"
          : "justify-end"
      }`}
    >
      <div className="w-full md:w-5/12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,.3)] transition">

        <span className="text-cyan-400 font-semibold">
          {item.year}
        </span>

        <h3 className="text-2xl font-bold mt-2">
          {item.title}
        </h3>

        <p className="text-gray-400 mt-1">
          {item.company}
        </p>

        <p className="text-gray-300 mt-5 leading-7">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          {item.technologies.map((tech: string) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
}