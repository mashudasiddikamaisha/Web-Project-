import { use, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useParams } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const Review = () => {
    const { user } = use(AuthContext);
    const { id } = useParams();

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!user) {
            return toast.error("Login required");
        }

        if (rating === 0) {
            return toast.error("Please select a rating");
        }

        const reviewData = {
            vehicleId: id,
            userEmail: user.email,
            userName: user.displayName,
            rating,
            comment,
        };

        fetch("http://localhost:3000/reviews", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(reviewData),
        })
            .then((res) => res.json())
            .then(() => {
                toast.success("Review submitted!");
                setRating(0);
                setComment("");
            })
            .catch(() => {
                toast.error("Something went wrong");
            });
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#1b263b] via-[#415a77] to-[#778da9]">

            <Toaster position="top-right" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-lg backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 text-white"
            >
                <h2 className="text-3xl font-bold text-center text-blue-400 mb-6">
                    Leave a Review
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Rating */}
                    <div>
                        <p className="text-gray-300 mb-2">Rating</p>
                        <div className="flex gap-2 text-2xl">
                            {[1, 2, 3, 4, 5].map((num) => (
                                <button
                                    type="button"
                                    key={num}
                                    onClick={() => setRating(num)}
                                    onMouseEnter={() => setHover(num)}
                                    onMouseLeave={() => setHover(0)}
                                    className={`transition ${
                                        num <= (hover || rating)
                                            ? "text-yellow-400 scale-110"
                                            : "text-gray-400"
                                    }`}
                                >
                                    <FaStar />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Comment */}
                    <div>
                        <label className="text-sm text-gray-300">
                            Your Review
                        </label>
                        <textarea
                            placeholder="Write your opinion..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white outline-none focus:border-blue-400"
                        />
                    </div>

                    {/* Submit */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
                    >
                        Submit Review
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
};

export default Review;