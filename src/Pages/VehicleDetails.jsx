import React, { use, useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import toast, { Toaster } from "react-hot-toast";
import { FaStar } from "react-icons/fa";

const VehicleDetails = () => {
    const { result: vehicle } = useLoaderData();
    const { user } = use(AuthContext);
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        if (!vehicle?._id) return;

        fetch(`http://localhost:3000/reviews/${vehicle._id}`)
            .then(res => res.json())
            .then(data => setReviews(data))
            .catch(err => console.error(err));
    }, [vehicle?._id]);

    const handleBooking = async () => {
        if (!user?.email) {
            toast.error("Please login first");
            return;
        }

        const bookingData = {
            vehicleId: vehicle._id,
            vehicleName: vehicle.vehicleName,
            pricePerDay: vehicle.pricePerDay,
            image: vehicle.coverImage,
            userEmail: user.email,
            ownerEmail: vehicle.userEmail,
            ownerName: vehicle.owner,
            createdAt: new Date(),
        };

        try {
            const res = await fetch("https://travel-ease-server-phi.vercel.app/bookings", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                body: JSON.stringify(bookingData),
            });

            const data = await res.json();

            if (data.result?.insertedId) {
                toast.success("Vehicle booked successfully!");
            } else {
                toast.error("Booking failed");
            }
        } catch {
            toast.error("Booking failed. Try again.");
        }
    };

    return (
        <div className="min-h-screen px-4 py-10 bg-gradient-to-br from-[#1b263b] via-[#415a77] to-[#778da9]">

            <Toaster position="top-right" />

            <div className="max-w-6xl mx-auto backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl mt-8 p-6 text-white">

                {/* TOP SECTION */}
                <div className="grid md:grid-cols-2 gap-6">

                    {/* IMAGE */}
                    <img
                        src={vehicle.coverImage}
                        alt={vehicle.vehicleName}
                        className="w-full h-[320px] object-cover rounded-xl"
                    />

                    {/* DETAILS */}
                    <div className="flex flex-col justify-between">

                        <div className="space-y-3">
                            <h1 className="text-3xl font-bold text-blue-400">
                                {vehicle.vehicleName}
                            </h1>

                            <p><span className="font-semibold text-gray-200">Category:</span> {vehicle.category}</p>
                            <p><span className="font-semibold text-gray-200">Location:</span> {vehicle.location}</p>
                            <p><span className="font-semibold text-gray-200">Price:</span> ${vehicle.pricePerDay} / day</p>
                            <p><span className="font-semibold text-gray-200">Availability:</span> {vehicle.availability}</p>
                            <p><span className="font-semibold text-gray-200">Owner:</span> {vehicle.owner}</p>

                            <p className="text-gray-300 mt-3">
                                {vehicle.description || "No description available."}
                            </p>
                        </div>

                        {/* BUTTON */}
                        <button
                            onClick={handleBooking}
                            className="mt-6 w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
                        >
                            Book Now
                        </button>
                    </div>
                </div>

                {/* REVIEWS */}
                <div className="mt-8 border-t border-white/20 pt-6">

                    <h2 className="text-xl font-semibold mb-4 text-blue-400">
                        Reviews ({reviews.length})
                    </h2>

                    {reviews.length === 0 ? (
                        <p className="text-gray-300">No reviews yet.</p>
                    ) : (
                        <div className="space-y-4">
                            {reviews.map((r) => (
                                <div
                                    key={r._id}
                                    className="bg-white/10 border border-white/20 backdrop-blur-md rounded-xl p-4"
                                >
                                    <p className="font-semibold text-blue-300">
                                        {r.userName}
                                    </p>

                                    <div className="flex mt-1">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar
                                                key={i}
                                                className={
                                                    i < r.rating
                                                        ? "text-yellow-400"
                                                        : "text-gray-500"
                                                }
                                            />
                                        ))}
                                    </div>

                                    <p className="text-gray-300 mt-2">
                                        {r.comment}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default VehicleDetails;