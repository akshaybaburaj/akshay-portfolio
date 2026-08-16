"use client";

import { experience } from "@/data/experience";
import TimelineItem from "./TimelineItem";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Experience &
          <span className="text-cyan-400">
            {" "}Projects
          </span>
        </h2>

        <p className="text-center text-gray-400 mt-6 mb-24">
          Professional journey across enterprise applications.
        </p>

        <div className="relative">

          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-1 bg-cyan-500 h-full rounded-full"></div>

          {experience.map((item, index) => (
            <TimelineItem
              key={index}
              item={item}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  );
}