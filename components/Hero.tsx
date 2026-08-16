"use client";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center">

      <div className="text-center">

        <motion.p
          initial={{opacity:0,y:80}}
          animate={{opacity:1,y:0}}
          transition={{ duration:1 }}
          className="text-cyan-400"
        >
          Hello, I'm
        </motion.p>

       <motion.h1
  className="
    text-6xl
    md:text-8xl
    lg:text-[6rem]
    font-extrabold
    mt-5
    flex
    justify-center
    flex-wrap
    animated-gradient
  "
>
  {"Akshay Baburaj".split("").map((char, index) => (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 80, rotateX: 90 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        delay: index * 0.06,
        duration: 0.6,
        ease: "easeOut",
      }}
      whileHover={{
        scale: 1.15,
        textShadow: "0px 0px 20px #22d3ee",
      }}
      className={`${
        char === " " ? "w-6" : ""
      } animated-gradient`}
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  ))}
</motion.h1>
        <div className="text-3xl text-cyan-400 mt-6">

          <TypeAnimation
            sequence={[
              "Java Backend Developer",
              2000,
              "Spring Boot Developer",
              2000,
              "AWS Developer",
              2000,
              "Microservices Engineer",
              2000
            ]}
            repeat={Infinity}
          />

        </div>

        <p className="mt-8 text-gray-400 max-w-2xl mx-auto">

          Building scalable enterprise backend systems with Java,
          Spring Boot, AWS and Kafka.

        </p>

        <div className="mt-12 flex justify-center gap-6">

          {/* <a
            href="#projects"
           className="px-8 py-4 rounded-full bg-cyan-500 hover:scale-110 transition duration-300"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            download
           className="px-8 py-4 rounded-full bg-cyan-500 hover:scale-110 transition duration-300"
          >
            Download Resume
          </a> */}

          <a
  href="#projects"
  className="
    px-8
    py-4
    rounded-full
    bg-gradient-to-r
    from-orange-500
    to-amber-500
    text-white
    font-semibold
    transition-all
    duration-300
    hover:scale-110
    hover:shadow-[0_0_30px_rgba(249,115,22,0.6)]
  "
>
  View Projects
</a>

<a
  href="/resume.pdf"
  download
  className="
    px-8
    py-4
    rounded-full
    bg-gradient-to-r
    from-orange-500
    to-amber-500
    text-white
    font-semibold
    transition-all
    duration-300
    hover:scale-110
    hover:shadow-[0_0_30px_rgba(249,115,22,0.6)]
  "
>
  Download Resume
</a>

        </div>

      </div>

    </section>
  );
}