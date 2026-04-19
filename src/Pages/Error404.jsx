import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const Error404 = () => {
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-black/30 backdrop-blur-md px-4 text-center text-white">

      {/* Big Number */}
      <motion.h1
        className="text-[7rem] md:text-[9rem] font-extrabold text-blue-400"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        404
      </motion.h1>

      {/* Message */}
      <motion.p
        className="text-lg md:text-2xl text-gray-300 max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </motion.p>

      {/* Button */}
      <motion.div
        className="mt-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-lg transition"
          >
            Go Back Home
          </motion.button>
        </Link>
      </motion.div>

    </div>
  );
};

export default Error404;
