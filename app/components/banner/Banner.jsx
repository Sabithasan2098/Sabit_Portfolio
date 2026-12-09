'use client';


import headerImg from '@/public/web-developer.png';
import Image from 'next/image';
import { motion } from 'motion/react';

const Banner = () => {
  // ── অ্যানিমেশন ভেরিয়েন্ট ──
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  return (
    <section id='home' className="px-4 md:px-8 relative">
      {/* ── Theme Toggle (উপরের ডান কোণে) ── */}
      <div className="absolute top-6 right-4 md:right-8 z-10">
    
      </div>

      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-10 md:my-28 max-w-6xl mx-auto">
        {/* ── টেক্সট সাইড ── */}
        <motion.div
          className="flex-1 text-center md:text-left"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={fadeUp}
            className="text-[#464645] dark:text-gray-200 text-2xl md:text-4xl lg:text-5xl font-medium leading-snug"
          >
            Hi, I am
            <motion.span
              variants={fadeUp}
              className="block mt-2 mb-2 md:mb-5 text-4xl md:text-7xl font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent"
            >
              Sabit Hasan
            </motion.span>
            <motion.span
              variants={fadeUp}
              className="block text-xl md:text-3xl text-gray-700 dark:text-gray-300"
            >
              Junior Web Developer
            </motion.span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto md:mx-0 leading-relaxed"
          >
            I am a junior web developer with a strong passion for building web
            applications. I am continuously learning new technologies and
            improving my skills in frontend and backend development.
          </motion.p>

          {/* ── CTA বাটন ── */}
          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-xl bg-orange-400 text-white font-medium shadow-lg shadow-orange-400/30 hover:bg-orange-500 transition-colors text-center"
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:border-orange-400 hover:text-orange-500 dark:hover:border-orange-400 dark:hover:text-orange-400 transition-colors text-center"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ── ইমেজ সাইড ── */}
        <motion.div
          className="flex-shrink-0 relative"
          variants={fadeRight}
          initial="hidden"
          animate="visible"
        >
          {/* Glow / Blob ইফেক্ট */}
          <div className="absolute inset-0 bg-orange-400/20 dark:bg-orange-500/30 rounded-full blur-3xl scale-90 -z-10" />

          {/* Floating ইমেজ */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Image
              src={headerImg}
              alt="Sabit Hasan - Web Developer"
              priority
              className="h-64 w-64 md:h-80 md:w-80 object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;