import { use, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../Provider/AuthProvider";
import Loading from "./Loading";
import { format } from "date-fns";
import Error404 from "./Error404";

const MyBookings = () => {
    const { user } = use(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user?.email) return;

        axios
            .get(`http://localhost:3000/bookings?email=${user?.email}`)
            .then((res) => {
                setBookings(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to load bookings.");
                setLoading(false);
            });
    }, [user?.email]);

    if (loading) return <Loading />;
    if (error) return <Error404 />;

    const handleCancel = async (id) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this booking?"
        );
        if (!confirmCancel) return;

        try {
            await axios.delete(`http://localhost:3000/bookings/${id}`);

            setBookings((prev) => prev.filter((b) => b._id !== id));
        } catch {
            alert("Failed to cancel booking");
        }
    };

    return (
        <div className="min-h-screen px-4 py-10 bg-gradient-to-br from-[#1b263b] via-[#415a77] to-[#778da9]">

            <h1 className="text-3xl font-bold text-center text-blue-400 mt-8 mb-10">
                My Bookings
            </h1>

            {bookings.length === 0 ? (
                <p className="text-center text-gray-200">
                    You have no bookings yet.
                </p>
            ) : (
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

                    {bookings.map((booking) => (
                        <div
                            key={booking._id}
                            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
                        >

                            {/* Image */}
                            <div className="h-44 w-full">
                                <img
                                    src={booking.image}
                                    alt={booking.vehicleName}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5 text-white">

                                <h2 className="text-xl font-semibold text-blue-400 mb-2">
                                    {booking.vehicleName}
                                </h2>

                                <p className="text-sm text-gray-200">
                                    <span className="text-gray-300">Price Per Day:</span>{" "}
                                    <span className="font-semibold text-white">
                                        ${booking.pricePerDay}
                                    </span>
                                </p>

                                <p className="text-sm text-gray-200 mt-1">
                                    <span className="text-gray-300">Booked On:</span>{" "}
                                    {format(new Date(booking.createdAt), "dd MMM yyyy")}
                                </p>

                                <p className="text-sm text-gray-300 mt-2">
                                    Owner:{" "}
                                    <span className="text-white font-medium">
                                        {booking.ownerName}
                                    </span>
                                </p>

                                {/* Button */}
                                <button
                                    onClick={() => handleCancel(booking._id)}
                                    className="mt-5 w-full px-4 py-2 rounded-lg bg-blue-400 hover:bg-blue-600 transition text-white font-medium"
                                >
                                    Cancel Booking
                                </button>

                            </div>
                        </div>
                    ))}

                </div>
            )}
        </div>
    );
};

export default MyBookings;