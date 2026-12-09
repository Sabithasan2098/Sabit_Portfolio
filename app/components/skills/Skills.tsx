"use client";

import React from "react";
import { motion } from "motion/react";
import { GiCheckMark } from "react-icons/gi";
import { RiCodeSSlashLine, RiServerLine } from "react-icons/ri";

type SkillCategory = {
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
  color: string;
  glow: string;
  skills: string[];
};

const categories: SkillCategory[] = [
  {
    title: "Frontend",
    Icon: RiCodeSSlashLine,
    color: "text-orange-500",
    glow: "group-hover:shadow-orange-400/30",
    skills: [
      "Javascript",
      "Typescript",
      "React.js",
      "NextJS",
      "Tailwind CSS",
      "shadcn UI",
      "Material UI",
    ],
  },
  {
    title: "Backend",
    Icon: RiServerLine,
    color: "text-sky-500",
    glow: "group-hover:shadow-sky-400/30",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB/Mongoose",
      "Authentication (JWT, Firebase)",
    ],
  },
];

const Skills = () => {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  // কার্ডের ভেতরের লেখা — বাম থেকে ভেসে আসে
  const textFromLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  // প্রতিটি স্কিল আইটেমের জন্য স্ট্যাগার
  const listContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.15 },
    },
  };

  const listItem = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.45, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="skills"
      className="relative py-16 md:py-28 overflow-hidden transition-colors duration-300
                 bg-gradient-to-b from-white via-orange-50/40 to-white
                 dark:from-[#0a0a0f] dark:via-[#0d0d14] dark:to-[#0a0a0f]"
    >
      {/* গ্রিড প্যাটার্ন */}
      <div
        className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />

      {/* ডট প্যাটার্ন */}
      <div
        className="absolute inset-0 z-0 opacity-30 dark:opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.18) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
        }}
      />

      {/* গ্লো ব্লব */}
      <div className="absolute top-0 left-1/4 z-0 w-[400px] h-[400px] rounded-full bg-orange-400/25 dark:bg-orange-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 z-0 w-[400px] h-[400px] rounded-full bg-sky-400/25 dark:bg-sky-500/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[300px] h-[300px] rounded-full bg-purple-400/15 dark:bg-purple-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        {/* হেডিং */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 dark:text-gray-100">
            My{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              Skills
            </span>{" "}
            Overview
          </h1>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-orange-400 to-amber-500" />
        </motion.div>

        {/* কার্ড গ্রিড */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-stretch justify-center gap-16 md:gap-10"
        >
          {categories.map((cat) => {
            const Icon = cat.Icon;
            return (
              <motion.div
                key={cat.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group relative w-full max-w-sm mx-auto md:mx-0 pt-14"
              >
                {/* ফ্লোটিং আইকন */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 z-20"
                >
                  <div className="w-24 h-24 rounded-full bg-white dark:bg-gray-800 shadow-lg ring-4 ring-white dark:ring-[#0d0d14] flex items-center justify-center">
                    <Icon className={`w-12 h-12 ${cat.color}`} />
                  </div>
                </motion.div>

                {/* কার্ড বডি */}
                <div
                  className={`h-full rounded-2xl px-8 pb-10 pt-16
                              bg-white dark:bg-gray-900
                              border border-gray-200/80 dark:border-white/10
                              shadow-lg shadow-gray-200/50 dark:shadow-black/30
                              transition-all duration-300 ${cat.glow}
                              group-hover:shadow-2xl
                              group-hover:border-orange-300/60 dark:group-hover:border-orange-400/30`}
                >
                  {/* কার্ডের টাইটেল — সাইড থেকে ভেসে আসে */}
                  <motion.h2
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={textFromLeft}
                    className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6"
                  >
                    {cat.title}
                  </motion.h2>

                  {/* স্কিল লিস্ট — একটার পর একটা সাইড থেকে ভেসে আসে */}
                  <motion.ul
                    variants={listContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="space-y-3"
                  >
                    {cat.skills.map((skill) => (
                      <motion.li
                        key={skill}
                        variants={listItem}
                        whileHover={{ x: 4 }}
                        className="flex gap-3 items-center text-gray-700 dark:text-gray-300"
                      >
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-100 dark:bg-sky-500/20 flex items-center justify-center">
                          <GiCheckMark className="text-sky-600 dark:text-sky-400 text-xs" />
                        </span>
                        <span className="text-sm md:text-base">{skill}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
