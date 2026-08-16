"use client";

import { motion } from "framer-motion";
import { BarChart3,FlaskConical } from "lucide-react";
import {
  Coffee,
  Database,
  Cloud,
  GitBranch,
  Server,
  Boxes,
  Cpu,
  Code2,
  Workflow,
} from "lucide-react";
import {
  FaJava,
  FaPython,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiApachemaven,
  SiJenkins,
  SiGithubactions,
  SiPostman,
  SiJunit5,
  SiIntellijidea,
  SiEclipseide,
  SiUipath,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";



const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Backend Frameworks",
    skills: [
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Hibernate",
    ],
  },
  {
    title: "Architecture",
    skills: [
      "Microservices",
      "REST APIs",
      "Apache Kafka",
    ],
  },
  {
    title: "Cloud & AWS",
    skills: [
      "AWS",
      "EC2",
      "S3",
      "RDS",
      "Lambda",
      "API Gateway",
      "SQS",
      "DynamoDB",
      "CloudWatch",
      "IAM",
    ],
  },
  {
    title: "Databases",
    skills: [
      "MySQL",
      "PL/SQL",
    ],
  },
  {
    title: "DevOps & CI/CD",
    skills: [
      "Git",
      "GitHub Actions",
      "Maven",
      "Jenkins",
      "Docker",
    ],
  },
  {
    title: "Testing",
    skills: [
      "JUnit",
      "Mockito",
      "Postman",
    ],
  },
  {
    title: "Automation & BI",
    skills: [
      "Power BI",
      "UiPath",
      "PowerApps",
    ],
  },
  {
    title: "Development Tools",
    skills: [
      "IntelliJ IDEA",
      "Eclipse",
      "Visual Studio Code",
    ],
  },
  {
    title: "Methodologies",
    skills: [
      "Agile",
      "Scrum",
      "Performance Tuning",
      "Debugging",
      "Troubleshooting",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center"
        >
          My <span className="text-cyan-400">Skills</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-400 text-center mt-6 max-w-2xl mx-auto"
        >
          Technologies I use to build scalable enterprise applications.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {skillCategories.map((category, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{
      delay: index * 0.1,
      duration: 0.6,
    }}
    whileHover={{
      y: -8,
      scale: 1.02,
    }}
    className="
      rounded-3xl
      bg-white/5
      backdrop-blur-xl
      border
      border-white/10
      p-8
      hover:border-cyan-400
      hover:shadow-[0_0_35px_rgba(34,211,238,.25)]
      transition-all
    "
  >
    <h3 className="text-2xl font-bold text-cyan-400 mb-6">
      {category.title}
    </h3>

    <div className="flex flex-wrap gap-3">
      {category.skills.map((skill) => (
        <span
          key={skill}
          className="
            px-4
            py-2
            rounded-full
            bg-cyan-500/10
            border
            border-cyan-500/20
            text-gray-200
            hover:bg-cyan-500
            hover:text-white
            transition-all
            cursor-pointer
          "
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
))}
        </div>

      </div>
    </section>
  );
}