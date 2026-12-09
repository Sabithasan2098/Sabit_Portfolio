"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import projectPic from "@/public/Nongor-Foundation.png";
import projectPic2 from "@/public/Nongor-Foundation.png"; // 👈 পরে আসল ইমেজ দিয়ে বদলান
import projectPic3 from "@/public/Nongor-Foundation.png"; // 👈 পরে আসল ইমেজ দিয়ে বদলান
import type { StaticImageData } from "next/image";

type Project = {
  title: string;
  description: string;
  tech: string[];
  image: StaticImageData;
  liveUrl: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    title: "Charity Website",
    description:
      "A fully responsive Charity Website front-end interface with modern UI and smooth user experience.",
    tech: ["Next.js", "Tailwind", "Material UI", "NextAuth"],
    image: projectPic,
    liveUrl: "https://nongor-foundation-one.vercel.app/",
  },
  {
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce platform with product listing, cart, checkout, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
    image: projectPic2,
    liveUrl: "https://your-ecommerce.vercel.app/",
    githubUrl: "https://github.com/your-username/ecommerce",
  },
  {
    title: "Task Manager App",
    description:
      "A productivity app to manage daily tasks with drag-and-drop, filters, and local storage persistence.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    image: projectPic3,
    liveUrl: "https://your-task-app.vercel.app/",
    githubUrl: "https://github.com/your-username/task-manager",
  },
];

const Projects = () => {
  const shouldReduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.25 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="projects"
      className="relative mt-10 md:mt-40 py-20 md:py-28 overflow-hidden transition-colors duration-500
                 bg-gradient-to-b from-white via-sky-50/60 to-white
                 dark:from-[#0a0a0f] dark:via-[#0b0d16] dark:to-[#0a0a0f]"
    >
      {/* ── লেয়ার ১: বড় নরম গ্লো ব্লব (মেঘের আলো) ── */}
      <motion.div
        animate={shouldReduce ? {} : { y: [0, 20, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 right-1/4 z-0 w-[500px] h-[500px] rounded-full bg-sky-300/30 dark:bg-sky-600/15 blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={shouldReduce ? {} : { y: [0, -20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/4 z-0 w-[500px] h-[500px] rounded-full bg-orange-300/30 dark:bg-orange-600/10 blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={shouldReduce ? {} : { x: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[400px] h-[400px] rounded-full bg-purple-300/20 dark:bg-purple-600/10 blur-[90px] pointer-events-none"
      />

      {/* ── লেয়ার ২: নরম মেঘের টেক্সচার ── */}
      <div
        className="absolute inset-0 z-0 opacity-30 dark:opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 40% 30% at 20% 30%, rgba(255,255,255,0.8), transparent), radial-gradient(ellipse 35% 25% at 80% 20%, rgba(255,255,255,0.6), transparent), radial-gradient(ellipse 45% 30% at 60% 80%, rgba(255,255,255,0.5), transparent)",
        }}
      />

      {/* ── লেয়ার ৩: ভাসমান ছোট মেঘের দল ── */}
      {!shouldReduce && (
        <>
          <motion.div
            animate={{ x: ["-10%", "110%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute top-[15%] z-0 w-32 h-10 bg-white/40 dark:bg-white/5 rounded-full blur-md pointer-events-none"
          />
          <motion.div
            animate={{ x: ["110%", "-10%"] }}
            transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            className="absolute top-[60%] z-0 w-24 h-8 bg-white/30 dark:bg-white/5 rounded-full blur-md pointer-events-none"
          />
          <motion.div
            animate={{ x: ["-10%", "110%"] }}
            transition={{
              duration: 48,
              repeat: Infinity,
              ease: "linear",
              delay: 5,
            }}
            className="absolute top-[35%] z-0 w-40 h-12 bg-white/25 dark:bg-white/[0.03] rounded-full blur-lg pointer-events-none"
          />
        </>
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        {/* হেডিং */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-20"
        >
          <motion.h1
            animate={shouldReduce ? {} : { y: [0, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="text-2xl md:text-4xl font-bold text-gray-800 dark:text-gray-100"
          >
            My{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h1>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-orange-400 to-amber-500" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-4 text-sm md:text-base text-gray-500 dark:text-gray-400"
          >
            A few things I&apos;ve built — floating by, just like clouds.
          </motion.p>
        </motion.div>

        {/* প্রজেক্ট গ্রিড */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              animate={
                shouldReduce
                  ? {}
                  : {
                      y: [0, -16, 0],
                      x: [0, index % 2 === 0 ? 6 : -6, 0],
                      rotate: [0, index % 2 === 0 ? 0.6 : -0.6, 0],
                    }
              }
              transition={{
                y: {
                  duration: 6 + index * 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.9,
                },
                x: {
                  duration: 8 + index * 0.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.7,
                },
                rotate: {
                  duration: 7 + index * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.6,
                },
              }}
              whileHover={{
                y: -24,
                scale: 1.03,
                rotate: 0,
                transition: { duration: 0.4, ease: "easeOut" },
              }}
              style={{
                filter:
                  "drop-shadow(0 20px 25px rgba(0,0,0,0.08)) drop-shadow(0 8px 10px rgba(0,0,0,0.04))",
              }}
              className="group relative rounded-3xl overflow-hidden
                         bg-white/90 dark:bg-gray-900/80 backdrop-blur-xl
                         border border-white/60 dark:border-white/10
                         hover:border-orange-300/60 dark:hover:border-orange-400/30
                         transition-colors duration-300
                         will-change-transform"
            >
              {/* ইমেজ + hover overlay */}
              <div className="relative w-full aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* নরম গ্লো overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                  <div className="flex gap-3">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 text-sm font-medium rounded-lg bg-orange-400 text-white hover:bg-orange-500 transition-colors shadow-lg shadow-orange-400/30"
                    >
                      Live Demo
                    </motion.a>
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 text-sm font-medium rounded-lg bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30 transition-colors"
                      >
                        GitHub
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>

              {/* কনটেন্ট */}
              <div className="p-5 md:p-6">
                <h3 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-100">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm md:text-base leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-medium rounded-full
                                 bg-orange-400/10 text-orange-500 dark:text-orange-400
                                 border border-orange-400/20 backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex gap-4 md:hidden">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-orange-500 dark:text-orange-400 hover:underline"
                  >
                    Live Demo →
                  </a>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:underline"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
