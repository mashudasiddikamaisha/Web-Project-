import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";
import toast, { Toaster } from "react-hot-toast";
import { AuthContext } from "../Provider/AuthProvider";
import { motion } from "framer-motion";

const Register = () => {
    const { createUser, setUser, updateUser, googleSignIn } = use(AuthContext);

    const [nameError, setNameError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        if (name.length < 5) {
            setNameError("Name must be at least 5 characters");
            return;
        } else {
            setNameError("");
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
        if (!passwordRegex.test(password)) {
            setPasswordError(
                "Password must be 6+ chars with uppercase & lowercase"
            );
            return;
        } else {
            setPasswordError("");
        }

        createUser(email, password)
            .then((result) => {
                const user = result.user;

                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        const userInfo = {
                            name,
                            email,
                            photo,
                            role: "user",
                        };

                        fetch("http://localhost:3000/users", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify(userInfo),
                        });

                        setUser({
                            ...user,
                            displayName: name,
                            photoURL: photo,
                        });

                        toast.success("Registered successfully!");
                        navigate("/");
                    })
                    .catch(() => {
                        setUser(user);
                    });
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

    const handleGoogleSignIn = () => {
        googleSignIn()
            .then((result) => {
                setUser(result.user);
                toast.success("Logged in with Google");
                navigate("/");
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

    return (
        <div className="min-h-screen mt-8 flex items-center justify-center px-4 bg-gradient-to-br from-[#1b263b] via-[#415a77] to-[#778da9]">

            <Toaster position="top-right" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 text-white"
            >
                <h2 className="text-center text-3xl font-bold text-blue-400 mb-6">
                    Create Account
                </h2>

                <form onSubmit={handleRegister} className="space-y-4">

                    {/* Name */}
                    <div>
                        <label className="text-sm text-gray-200">Name</label>
                        <input
                            name="name"
                            type="text"
                            required
                            placeholder="Your name"
                            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white outline-none focus:border-blue-400"
                        />
                        {nameError && (
                            <p className="text-red-400 text-xs mt-1">{nameError}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="text-sm text-gray-200">Email</label>
                        <input
                            name="email"
                            type="email"
                            required
                            placeholder="Enter email"
                            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white outline-none focus:border-blue-400"
                        />
                    </div>

                    {/* Photo */}
                    <div>
                        <label className="text-sm text-gray-200">Photo URL</label>
                        <input
                            name="photo"
                            type="text"
                            placeholder="Photo URL"
                            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white outline-none focus:border-blue-400"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-sm text-gray-200">Password</label>
                        <input
                            name="password"
                            type="password"
                            required
                            placeholder="Enter password"
                            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white outline-none focus:border-blue-400"
                        />
                        {passwordError && (
                            <p className="text-red-400 text-xs mt-1">
                                {passwordError}
                            </p>
                        )}
                    </div>

                    {/* Register Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
                    >
                        Register
                    </motion.button>

                    {/* Divider */}
                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-[1px] bg-white/20"></div>
                        <span className="text-sm text-gray-300">OR</span>
                        <div className="flex-1 h-[1px] bg-white/20"></div>
                    </div>

                    {/* Google */}
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition"
                    >
                        <FcGoogle size={22} />
                        Continue with Google
                    </motion.button>

                    <p className="text-center text-sm pt-3 text-gray-200">
                        Already have an account?{" "}
                        <Link to="/login" className="text-blue-400 hover:underline">
                            Login
                        </Link>
                    </p>
                </form>
            </motion.div>
        </div>
    );
};

export default Register;