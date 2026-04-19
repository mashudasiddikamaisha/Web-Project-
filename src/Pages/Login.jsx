import React, { useState, use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import toast, { Toaster } from 'react-hot-toast';
import { AuthContext } from '../Provider/AuthProvider';
import { motion } from "framer-motion";

const Login = () => {
    const { signIn, googleSignIn } = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [email, setEmail] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const password = form.password.value;
        signIn(email, password)
            .then(() => {
                toast.success('Login Successful', { duration: 5000 });
                navigate(location.state?.from?.pathname || '/');
            })
            .catch(err => {
                setError(err.code || err.message);
                toast.error("Login Failed", { duration: 5000 });
            });
    };

    const handleGoogleLogin = () => {
        googleSignIn()
            .then(() => {
                toast.success('Logged in with Google.', { duration: 5000 });
                navigate(location.state?.from?.pathname || '/');
            })
            .catch(err => {
                setError(err.message);
                toast.error(err.message, { duration: 5000 });
            });
    };

    
   return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#1b263b] via-[#415a77] to-[#778da9] mt-9">

            <Toaster position="top-right" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 text-white"
            >

                <h2 className="text-center text-3xl font-bold text-blue-400 mb-6">
                    Welcome Back
                </h2>

                <form onSubmit={handleLogin} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="text-sm text-gray-200">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your email"
                            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white outline-none focus:border-blue-400"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-sm text-gray-200">Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            placeholder="Enter your password"
                            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white outline-none focus:border-blue-400"
                        />
                    </div>

                    {/* Forgot */}
                    <div className="text-right text-sm">
                        <Link
                            to="/forgot-password"
                            state={{ email }}
                            className="text-blue-400 hover:underline"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    {error && (
                        <p className="text-red-400 text-sm">{error}</p>
                    )}

                    {/* Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
                    >
                        Login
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
                        onClick={handleGoogleLogin}
                        className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition"
                    >
                        <FcGoogle size={22} />
                        Continue with Google
                    </motion.button>

                    {/* Register */}
                    <p className="text-center text-sm pt-4 text-gray-200">
                        Don’t have an account?{" "}
                        <Link to="/register" className="text-blue-400 hover:underline">
                            Register
                        </Link>
                    </p>
                </form>
            </motion.div>
        </div>
    );
    
};

export default Login;
