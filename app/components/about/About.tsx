"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const stats = [
  { label: "Projects Built", value: "3+" },
  { label: "Technologies", value: "12+" },
  { label: "Months Learning", value: "24" },
  { label: "Coffee Cups", value: "∞" },
];

const highlights = [
  "React & Next.js",
  "Javascript & TypeScript",
  "Tailwind CSS",
  "express.js",
  "Node.js",
  "MongoDB",
  "Framer Motion",
];

const About = () => {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="relative my-10 md:my-40 py-32 md:py-48 overflow-hidden
                 bg-gradient-to-br from-orange-50 via-white to-sky-50
                 dark:from-[#0a0a0f] dark:via-[#0d0d14] dark:to-[#0a0a0f]
                 transition-colors duration-300"
    >
      {/* ── গ্রিড প্যাটার্ন ── */}
      <div
        className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />

      {/* ── অ্যানিমেটেড গ্রেডিয়েন্ট ব্লব ── */}
      <motion.div
        style={{ y }}
        className="absolute -top-24 -left-24 z-0 w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full
                   bg-orange-400/40 dark:bg-orange-500/25 blur-3xl pointer-events-none"
      />
      <motion.div
        style={{ y }}
        className="absolute -bottom-24 -right-24 z-0 w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full
                   bg-sky-400/40 dark:bg-sky-500/25 blur-3xl pointer-events-none"
      />
      <motion.div
        style={{ y }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[300px] h-[300px] rounded-full
                   bg-purple-400/30 dark:bg-purple-500/20 blur-3xl pointer-events-none"
      />

      {/* ── কনটেন্ট ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-gray-100"
          >
            About{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              Me
            </span>
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="w-20 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-orange-400 to-amber-500"
          />

          <motion.p
            variants={fadeUp}
            className="mt-6 md:mt-8 max-w-3xl mx-auto text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed"
          >
            I am currently focusing on full-stack web development using React,
            Next.js, and TypeScript. I enjoy building interactive and
            user-friendly web applications while learning best practices in
            modern web development. My goal is to become a proficient full-stack
            developer and work on real-world projects that solve meaningful
            problems.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap justify-center gap-2 md:gap-3"
          >
            {highlights.map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.08, y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="px-3 py-1.5 md:px-4 md:py-2 text-sm md:text-base rounded-full
                           bg-white/80 dark:bg-white/5 backdrop-blur-md
                           border border-gray-200 dark:border-white/10
                           text-gray-700 dark:text-gray-200
                           hover:bg-orange-400/10 hover:border-orange-400/50
                           transition-colors cursor-default shadow-sm"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="p-4 md:p-6 rounded-2xl
                           bg-white/80 dark:bg-white/5 backdrop-blur-md
                           border border-gray-200 dark:border-white/10
                           shadow-sm hover:shadow-lg hover:shadow-orange-400/10
                           transition-shadow"
              >
                <p className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs md:text-sm text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
