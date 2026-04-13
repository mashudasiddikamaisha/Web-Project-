import { use, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import { FaStar } from "react-icons/fa";


const Review = () => {
    const { user } = use(AuthContext);
    const { id } = useParams();

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!user) return toast.error("Login required");

        const reviewData = {
            vehicleId: id,
            userEmail: user.email,
            userName: user.displayName,
            rating,
            comment
        };

        fetch("http://localhost:3000/reviews", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(reviewData)
        })
            .then(res => res.json())
            .then(() => {
                toast.success("Review submitted!");
                setRating(0);
                setComment("");
            });
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl text-[#778da9] font-bold mb-4">Give Review</h2>

            <form onSubmit={handleSubmit}>

                <div className="mb-3 text-gray-500">
                    <p>Rating (out of 5)</p>
                    {[1, 2, 3, 4, 5].map(num => (
                        <button
                            type="button"
                            key={num}
                            onClick={() => setRating(num)}
                            className={num <= rating ? "text-yellow-400 text-2xl" : "text-gray-400 text-2xl"}
                        >
                            <FaStar />

                        </button>
                    ))}
                </div>

                <textarea
                    placeholder="Write your opinion"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="border p-2 w-full"
                    required
                />

                <button className="mt-3 px-4 py-2 bg-[#778da9] border-none hover:bg-[#1b263b] text-white">
                    Submit Review
                </button>
            </form>
        </div>
    );
};

export default Review;