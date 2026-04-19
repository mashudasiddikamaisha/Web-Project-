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


        axios.get(`http://localhost:3000/bookings?email=${user?.email}`)
            // .get(`https://travel-ease-server-phi.vercel.app/bookings?email=${user?.email}`)
            .then((res) => {
                setBookings(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to load bookings.");
                setLoading(false);
            });
    }, [user?.email]);

    if (loading) return <Loading></Loading>;
    if (error) return <Error404></Error404>
    const handleCancel = async (id) => {
        const confirmCancel = window.confirm("Are you sure you want to cancel this booking?");
        if (!confirmCancel) return;

        try {
            await axios.delete(`http://localhost:3000/bookings/${id}`)

            // remove from UI instantly
            const updatedBookings = bookings.filter((b) => b._id !== id);
            setBookings(updatedBookings);

        } catch (error) {
            alert("Failed to cancel booking");
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6" style={{ color: "#6b756a" }}>
                My Bookings
            </h1>

            {bookings.length === 0 ? (
                <p className="text-center text-gray-500">You have no bookings yet.</p>
            ) : (
                <div className="grid md:grid-cols-2 gap-6">
                    {bookings.map((booking) => (
                        <div
                            key={booking._id}
                            className="rounded-xl shadow-md overflow-hidden bg-white hover:shadow-lg transition duration-300"
                            style={{ border: "1px solid #6b756a40" }}
                        >
                            <div className="h-40 w-full">
                                <img
                                    src={booking.image}
                                    alt={booking.vehicleName}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="p-5">
                                <h2
                                    className="text-xl font-semibold mb-2"
                                    style={{ color: "#778da9" }}
                                >
                                    {booking.vehicleName}
                                </h2>

                                <p className="text-gray-600 mb-1">
                                    <span className="font-medium text-gray-700">Price Per Day:</span>{" "}
                                    <span className="font-semibold">${booking.pricePerDay}</span>
                                </p>

                                <p className="text-gray-600 mb-3">
                                    <span className="font-medium text-gray-700">Booked On:</span>{" "}
                                    {format(new Date(booking.createdAt), "dd MMM yyyy")}
                                </p>

                                <p className="text-gray-500 text-sm mb-4">
                                    Owner: <span className="font-medium text-gray-700">{booking.ownerName}</span>
                                </p>
                                <div className="p-5">
                                    <button
                                        onClick={() => handleCancel(booking._id)}
                                        className="mt-3 px-4 py-2 rounded-lg text-white bg-red-500 hover:bg-red-600 transition"
                                    >
                                        Cancel Booking
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookings;
