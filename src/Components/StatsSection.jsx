import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export  function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();

  const [counts, setCounts] = useState({
    users: 0,
    blogs: 0,
  });

  useEffect(() => {
    if (isInView) {
      let users = 0;
      let blogs = 0;

      const usersTarget = 4200; // example count
      const blogsTarget = 15800; // example count

      const duration = 2000; // animation duration in ms
      const incrementTime = 30;

      const interval = setInterval(() => {
        users += Math.ceil(usersTarget / (duration / incrementTime));
        blogs += Math.ceil(blogsTarget / (duration / incrementTime));

        if (users >= usersTarget && blogs >= blogsTarget) {
          users = usersTarget;
          blogs = blogsTarget;
          clearInterval(interval);
        }

        setCounts({ users, blogs });
      }, incrementTime);
    }
  }, [isInView]);

  return (
    <section
      ref={ref}
      className="py-20 w-full bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white flex flex-col items-center justify-center"
    >
      <h2 className="text-4xl md:text-5xl font-handlee font-bold text-center mb-4">
        A Universe of Writers & Readers ✨
      </h2>
      <p className="text-gray-400 text-center mb-12 max-w-2xl">
        Every dot shines brighter when it’s part of a constellation — join thousands of voices shaping the night.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 text-center">
        {/* Active Users */}
        <motion.div
          className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="text-5xl font-bold text-orange-500 mb-2">
            {counts.users.toLocaleString()}+
          </div>
          <h3 className="text-lg uppercase tracking-wide text-gray-300">Active Users</h3>
        </motion.div>

        {/* Total Blogs */}
        <motion.div
          className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-5xl font-bold text-orange-500 mb-2">
            {counts.blogs.toLocaleString()}+
          </div>
          <h3 className="text-lg uppercase tracking-wide text-gray-300">Total Blogs Published</h3>
        </motion.div>
      </div>
    </section>
  );
}
