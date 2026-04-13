import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const Error404 = () => {
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-[#f9fafb] px-4 text-center">
      <motion.h1
        className="text-[8rem] font-bold mb-6"
        style={{ color: "#778da9" }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        404
      </motion.h1>

      <motion.p
        className="text-xl md:text-2xl mb-6 text-gray-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Oops! The page you are looking for does not exist.
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <Link to="/">
          <button
            className="px-6 py-3 rounded-lg font-semibold text-white text-lg transition"
            style={{ backgroundColor: "#778da9" }}
          >
            Go Back Home
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default Error404;
