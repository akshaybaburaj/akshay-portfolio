"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Award,
  Code2,
} from "lucide-react";

const stats = [
  {
    icon: <Briefcase size={30} />,
    title: "4+ Years",
    subtitle: "Experience",
  },
  {
    icon: <Code2 size={30} />,
    title: "8+ Projects",
    subtitle: "Completed",
  },
  {
    icon: <Award size={30} />,
    title: "AWS",
    subtitle: "Certified",
  },
  {
    icon: <GraduationCap size={30} />,
    title: "9.2 CGPA",
    subtitle: "B.Tech CSE",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src="/images/profile.png"
            alt="Profile"
            className="rounded-3xl shadow-2xl border border-cyan-500/20 hover:scale-105 transition duration-500"
          />
        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-cyan-400 tracking-[6px] uppercase">
            About Me
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Building Enterprise
            <span className="text-cyan-400"> Backend Solutions.</span>
          </h2>

          <p className="text-gray-400 mt-8 leading-8">
            I'm a Java Backend Developer with 4+ years of experience
            developing enterprise applications using Java, Spring Boot,
            Microservices, Kafka and AWS. I enjoy designing scalable
            backend systems, solving complex problems, and building
            high-performance applications.
          </p>

          <div className="grid grid-cols-2 gap-5 mt-12">
            {stats.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.5,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 hover:border-cyan-400 transition-all"
              >
                <div className="text-cyan-400 mb-3">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-gray-400">
                  {item.subtitle}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}