import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const categories = [
  { name: "SUVs", img: "https://i.ibb.co.com/qFFM1TtT/SUV.jpg" },
  { name: "Electric", img: "https://i.ibb.co.com/9PcH2kp/electric-car.jpg" },
  { name: "Vans", img: "https://i.ibb.co.com/ymYLRh06/van.avif" },
  { name: "Sedans", img: "https://i.ibb.co.com/TqcN2Wpy/sedan.jpg" },
];

const StaticSection = () => {
  return (
    <div className="w-full px-6 md:px-12 lg:px-20 py-20 space-y-24">

      {/* ===== Categories ===== */}
      <section>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-base-content mb-10"
        >
          Top Categories
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Link
                to="/vehicles"
                className="group relative block rounded-2xl overflow-hidden shadow-lg"
              >

                {/* Image */}
                <img
                  src={category.img}
                  alt={category.name}
                  className="w-full h-44 object-cover group-hover:scale-110 transition duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition flex items-center justify-center">
                  <span className="text-white text-lg font-semibold tracking-wide">
                    {category.name}
                  </span>
                </div>

              </Link>
            </motion.div>
          ))}

        </div>
      </section>

      {/* ===== About Section ===== */}
      <section className="bg-gradient-to-r from-black via-[#0f172a] to-black text-white rounded-2xl shadow-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">

        {/* Image */}
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          src="https://i.ibb.co.com/5xcngDLP/car-rent.webp"
          alt="About TravelEase"
          className="w-full md:w-1/3 rounded-xl shadow-lg"
        />

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-2/3"
        >
          <h2 className="text-3xl font-bold mb-4">
            About <span className="text-blue-400">TravelEase</span>
          </h2>

          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            TravelEase is your one-stop platform to find and book vehicles for any journey.
            Whether you're looking for SUVs, electric cars, vans, or sedans, we make it easy
            to explore and travel with confidence, comfort, and style.
          </p>

          <Link to="/vehicles">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition shadow-lg"
            >
              Explore Vehicles
            </motion.button>
          </Link>
        </motion.div>

      </section>

    </div>
  );
};

export default StaticSection;
