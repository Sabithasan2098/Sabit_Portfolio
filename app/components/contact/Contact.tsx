"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "motion/react";
import { FaLinkedin, FaGithubSquare } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaPaperPlane } from "react-icons/fa6";

type Status = "" | "sending" | "success" | "error";

const socials = [
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/sabit-hasan-088693341/",
    label: "LinkedIn",
    color: "hover:text-blue-500",
  },
  {
    icon: FaGithubSquare,
    href: "https://github.com/Sabithasan2098",
    label: "GitHub",
    color: "hover:text-gray-900 dark:hover:text-white",
  },
  {
    icon: SiGmail,
    href: "mailto:sabithasan2098@gmail.com",
    label: "Email",
    color: "hover:text-red-500",
  },
];

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("");

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setStatus("sending");

    emailjs
      .sendForm(
        `${process.env.NEXT_PUBLIC_SERVICE_ID}`,
        `${process.env.NEXT_PUBLIC_TEMPLATE_ID}`,
        form.current,
        `${process.env.NEXT_PUBLIC_PUBLIC_KEY}`,
      )
      .then(
        (result) => {
          console.log("Message Sent: ", result.text);
          setStatus("success");
          form.current?.reset();
          setTimeout(() => setStatus(""), 5000);
        },
        (error) => {
          console.log("Error: ", error.text);
          setStatus("error");
          setTimeout(() => setStatus(""), 5000);
        },
      );
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-[#0a0a0f] transition-colors duration-300"
    >
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        {/* হেডিং */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-gray-800 dark:text-gray-100">
            Contact{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="w-20 h-1 mx-auto mt-4 rounded-full bg-gradient-to-r from-orange-400 to-amber-500" />
          <p className="mt-4 text-sm md:text-base text-gray-600 dark:text-gray-400">
            Have a project in mind or just want to say hi? Let&apos;s talk.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="bg-gray-100 dark:bg-gray-900 p-6 md:p-8 rounded-2xl shadow-lg dark:shadow-black/30 border border-gray-200 dark:border-gray-800"
        >
          <form ref={form} onSubmit={sendEmail} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-1 text-sm">
                Your Name
              </label>
              <input
                type="text"
                name="user_name"
                placeholder="Enter your name"
                className="w-full p-3 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-1 text-sm">
                Email Address
              </label>
              <input
                type="email"
                name="user_email"
                placeholder="Enter your email"
                className="w-full p-3 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition"
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-1 text-sm">
                Your Message
              </label>
              <textarea
                name="message"
                rows={5}
                placeholder="Write your message here..."
                className="w-full p-3 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition resize-none"
                required
              ></textarea>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: status === "sending" ? 1 : 1.02 }}
              whileTap={{ scale: status === "sending" ? 1 : 0.98 }}
              className="w-full flex items-center justify-center gap-2 bg-orange-400 text-white font-semibold py-3 rounded-lg hover:bg-orange-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {status === "sending" ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <FaPaperPlane className="text-sm" />
                  Send Message
                </>
              )}
            </motion.button>
          </form>

          {/* Status Message */}
          <AnimatePresence>
            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-center text-green-600 dark:text-green-400 font-medium"
              >
                ✅ Message sent successfully!
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-center text-red-600 dark:text-red-400 font-medium"
              >
                ❌ Failed to send message. Try again.
              </motion.p>
            )}
          </AnimatePresence>

          {/* Social Links */}
          <div className="mt-8 text-center border-t border-gray-300 dark:border-gray-700 pt-6">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Or connect with me on
            </p>
            <div className="flex justify-center gap-6 mt-4">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ scale: 1.2, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className={`text-3xl text-gray-700 dark:text-gray-300 ${social.color} transition-colors`}
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
