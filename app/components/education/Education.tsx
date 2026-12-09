"use client";

import React from "react";
import { motion } from "motion/react";
import { GiCheckMark } from "react-icons/gi";
import { FaMinus } from "react-icons/fa6";

type Course = {
  title: string;
  status: "completed" | "ongoing";
  meta?: string;
};

const courses: Course[] = [
  {
    title: "Complete Web Development with Jhankar Mahbub",
    status: "completed",
    meta: "Jan 2020 – Jun 2020",
  },
  {
    title: "Level 2 Web Development by Jhankar Mahbub",
    status: "completed",
  },
  {
    title: "Next.js by Sumit Saha (Frontend Focused)",
    status: "completed",
  },
];

const Education = () => {
  // বাম কার্ড — বাম থেকে স্লাইড
  const slideFromLeft = {
    hidden: { opacity: 0, x: -100, rotateY: -12 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: { duration: 0.9, ease: "easeOut" as const },
    },
  };

  // ডান কার্ড — ডান থেকে স্লাইড
  const slideFromRight = {
    hidden: { opacity: 0, x: 100, rotateY: 12 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: { duration: 0.9, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="education"
      className="my-10 md:my-40 py-10 bg-white dark:bg-[#0a0a0f] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* হেডিং */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-20"
        >
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 dark:text-gray-100">
            My{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              Education
            </span>
          </h1>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-orange-400 to-amber-500" />
        </motion.div>

        {/* দুই কার্ড — 3D perspective wrapper */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          style={{ perspective: "1500px" }}
        >
          {/* ── Academic (বাম থেকে) ── */}
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{
              y: -6,
              rotateX: 4,
              rotateY: -4,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" },
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative bg-[#f7f8fa] dark:bg-gray-900 rounded-2xl py-8 pl-6 pr-4 border-l-[6px] border-orange-400 shadow-[10px_10px_40px_rgba(0,0,0,0.08)] dark:shadow-black/30 hover:shadow-orange-400/20 transition-shadow will-change-transform"
          >
            <div
              className="absolute top-6 right-6 text-3xl opacity-20"
              style={{ transform: "translateZ(40px)" }}
            >
              🎓
            </div>
            <h2
              className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100 pb-5"
              style={{ transform: "translateZ(20px)" }}
            >
              Academic Background
            </h2>
            <ul className="space-y-3" style={{ transform: "translateZ(10px)" }}>
              <li className="flex gap-3 items-start text-gray-700 dark:text-gray-300">
                <span className="flex-shrink-0 w-6 h-6 mt-0.5 rounded-full bg-sky-100 dark:bg-sky-500/20 flex items-center justify-center">
                  <GiCheckMark className="text-sky-600 dark:text-sky-400 text-xs" />
                </span>
                <div>
                  <p className="font-medium">
                    Bachelor of Arts (BA) in History
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Satkhira Government College
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-0.5">
                    2020 – 2021
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* ── Courses (ডান থেকে) ── */}
          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{
              y: -6,
              rotateX: 4,
              rotateY: 4,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" },
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative bg-[#f7f8fa] dark:bg-gray-900 rounded-2xl py-8 pl-6 pr-4 border-l-[6px] border-blue-500 shadow-[10px_10px_40px_rgba(0,0,0,0.08)] dark:shadow-black/30 hover:shadow-blue-500/20 transition-shadow will-change-transform"
          >
            <div
              className="absolute top-6 right-6 text-3xl opacity-20"
              style={{ transform: "translateZ(40px)" }}
            >
              💻
            </div>
            <h2
              className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100 pb-5"
              style={{ transform: "translateZ(20px)" }}
            >
              Courses & Training
            </h2>
            <ul className="space-y-4" style={{ transform: "translateZ(10px)" }}>
              {courses.map((course) => {
                const done = course.status === "completed";
                return (
                  <li
                    key={course.title}
                    className="flex gap-3 items-start text-gray-700 dark:text-gray-300"
                  >
                    <span
                      className={`flex-shrink-0 w-6 h-6 mt-0.5 rounded-full flex items-center justify-center ${
                        done
                          ? "bg-green-100 dark:bg-green-500/20"
                          : "bg-amber-100 dark:bg-amber-500/20"
                      }`}
                    >
                      {done ? (
                        <GiCheckMark className="text-green-600 dark:text-green-400 text-xs" />
                      ) : (
                        <FaMinus className="text-amber-600 dark:text-amber-400 text-xs" />
                      )}
                    </span>
                    <div>
                      <p className="font-medium text-sm md:text-base">
                        {course.title}
                      </p>
                      {course.meta && (
                        <p className="text-xs md:text-sm text-gray-500 dark:text-gray-500 mt-0.5">
                          {course.meta}
                        </p>
                      )}
                      {course.status === "ongoing" && (
                        <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400">
                          Ongoing
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
