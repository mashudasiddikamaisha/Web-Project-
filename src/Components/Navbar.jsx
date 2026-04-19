import React, { use, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { IoSunnyOutline } from "react-icons/io5";
import { FaBars, FaMoon } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { user, logOut, isAdmin } = use(AuthContext);
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        document.querySelector("html").setAttribute("data-theme", newTheme);
    };

    const handleLogout = () => {
        logOut()
            .then(() => toast.success("Logged out successfully"))
            .catch(() => toast.error("Logout failed"));
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-black/40 border-b border-white/10 text-white">

            <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-2xl md:text-3xl font-extrabold"
                >
                    <Link to="/">TravelEase</Link>
                </motion.div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6 text-lg">

                    {["/", "/vehicles", "/my-bookings"].map((path, i) => (
                        <Link
                            key={i}
                            to={path}
                            className="relative group"
                        >
                            <span>
                                {path === "/" ? "Home" :
                                    path === "/vehicles" ? "Vehicles" :
                                        "Bookings"}
                            </span>
                            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all group-hover:w-full"></span>
                        </Link>
                    ))}

                    {isAdmin && (
                        <>
                            <Link to="/add-vehicle" className="hover:text-blue-400 transition">Add Vehicle</Link>
                            <Link to="/my-vehicles" className="hover:text-blue-400 transition">My Vehicles</Link>
                        </>
                    )}
                </div>

                {/* Right Side */}
                <div className="hidden md:flex items-center gap-4">

                    {/* Theme Toggle */}
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
                    >
                        {theme === "light" ? <FaMoon /> : <IoSunnyOutline />}
                    </motion.button>

                    {!user ? (
                        <>
                            <Link className="px-4 py-1 rounded-full border border-white/20 hover:bg-white/10 transition" to="/login">
                                Login
                            </Link>
                            <Link className="px-4 py-1 rounded-full bg-blue-500 hover:bg-blue-600 transition" to="/register">
                                Register
                            </Link>
                        </>
                    ) : (
                        <>
                            {/* Avatar */}
                            <div className="relative group">
                                <img
                                    src={user.photoURL}
                                    alt="user"
                                    className="w-10 h-10 rounded-full border cursor-pointer"
                                />
                                <div className="absolute right-0 mt-2 hidden group-hover:block bg-black/80 backdrop-blur-md px-3 py-2 rounded shadow text-sm whitespace-nowrap">
                                    {user.displayName}
                                </div>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="px-4 py-1 rounded-full border border-white/20 hover:bg-red-500 transition"
                            >
                                Logout
                            </button>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setOpen(!open)}
                >
                    <FaBars />
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/80 backdrop-blur-md px-6 py-4 space-y-2"
                    >

                        <Link
                            to="/"
                            onClick={() => setOpen(false)}
                            className="block py-2 border-b border-white/10"
                        >
                            Home
                        </Link>

                        <Link
                            to="/vehicles"
                            onClick={() => setOpen(false)}
                            className="block py-2 border-b border-white/10"
                        >
                            Vehicles
                        </Link>

                        <Link
                            to="/my-bookings"
                            onClick={() => setOpen(false)}
                            className="block py-2 border-b border-white/10"
                        >
                            Bookings
                        </Link>

                        {isAdmin && (
                            <>
                                <Link
                                    to="/add-vehicle"
                                    onClick={() => setOpen(false)}
                                    className="block py-2 border-b border-white/10"
                                >
                                    Add Vehicle
                                </Link>

                                <Link
                                    to="/my-vehicles"
                                    onClick={() => setOpen(false)}
                                    className="block py-2 border-b border-white/10"
                                >
                                    My Vehicles
                                </Link>
                            </>
                        )}

                        {/* Theme */}
                        <button
                            onClick={toggleTheme}
                            className="w-full text-left py-2 border-b border-white/10"
                        >
                            {theme === "light" ? "Dark Mode" : "Light Mode"}
                        </button>

                        {/* Auth */}
                        {!user ? (
                            <div className="flex flex-col gap-2 pt-2">
                                <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
                                <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
                            </div>
                        ) : (
                            <button onClick={handleLogout} className="w-full text-left pt-2">
                                Logout
                            </button>
                        )}

                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
