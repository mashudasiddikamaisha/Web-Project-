import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiInstagram } from "react-icons/fi";
import { Link } from "react-router";
import { motion } from "framer-motion";

const Footer = () => {
    return (
        <footer className="relative w-full mt-16 text-white overflow-hidden">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-[#0f172a] to-black"></div>

            {/* Top Glow Effect */}
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-transparent to-black/40"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">

                {/* Grid Layout */}
                <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">

                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <h2 className="text-3xl font-extrabold mb-3">
                            TravelEase
                        </h2>
                        <p className="text-gray-400 text-sm">
                            Your trusted partner for seamless vehicle rentals. Travel smarter, faster, and better.
                        </p>
                    </motion.div>

                    {/* Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                        className="flex flex-col gap-2"
                    >
                        <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
                        <Link to="/" className="hover:text-blue-400 transition">Home</Link>
                        <Link to="/vehicles" className="hover:text-blue-400 transition">Vehicles</Link>
                        <Link to="/my-bookings" className="hover:text-blue-400 transition">My Bookings</Link>
                    </motion.div>

                    {/* Socials */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.7 }}
                    >
                        <h3 className="font-semibold text-lg mb-3">Follow Us</h3>

                        <div className="flex justify-center md:justify-start gap-5">

                            <motion.a
                                href="https://facebook.com"
                                target="_blank"
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-3 rounded-full bg-white/10 hover:bg-blue-500 transition"
                            >
                                <FaFacebook size={20} />
                            </motion.a>

                            <motion.a
                                href="https://twitter.com"
                                target="_blank"
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition"
                            >
                                <FaXTwitter size={20} />
                            </motion.a>

                            <motion.a
                                href="https://instagram.com"
                                target="_blank"
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-3 rounded-full bg-white/10 hover:bg-pink-500 transition"
                            >
                                <FiInstagram size={20} />
                            </motion.a>

                        </div>
                    </motion.div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-gray-400">
                    © {new Date().getFullYear()} TravelEase. All rights reserved.
                </div>

            </div>
        </footer>
    );
};

export default Footer;
