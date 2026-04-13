import React, { use, useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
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
            toast.error("Please Login for booking");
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
        }

        try {
            const res = await fetch("https://travel-ease-server-phi.vercel.app/bookings", {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

            const data = await res.json();
            if (data.result?.insertedId) {
                toast.success("Vehicles Booked Successfully");
            }
            else {
                toast.error("Failed to book this vehicle");
            }
        }
        catch (err) {
            toast.error("Booking Failed. Try Again.");
        }
    }

    return (
        <div className="max-w-5xl mx-auto mt-5 p-6 rounded-lg shadow-md bg-[#f3f4f2] border border-[#d8ddd6]">
            <Toaster position="top-right" toastOptions={{ duration: 5000 }} />
            <div className="flex flex-col md:flex-row gap-6">

                <img src={vehicle.coverImage} alt={vehicle.vehicleName} className="w-full md:w-1/2 h-auto rounded-lg object-cover border border-[#d8ddd6]" />

                <div className="flex-1 flex flex-col gap-4">

                    <h1 className="text-3xl font-bold text-[#778da9]">{vehicle.vehicleName}</h1>

                    <p className="text-gray-700"><span className="font-bold text-[#778da9]">Category:</span> {vehicle.category}</p>

                    <p className="text-gray-700"><span className="font-bold text-[#778da9]">Location:</span> {vehicle.location}</p>

                    <p className="text-gray-700"><span className="font-bold text-[#778da9]">Price:</span> ${vehicle.pricePerDay} / day</p>

                    <p className="text-gray-700"><span className="font-bold text-[#778da9]">Availability:</span> {vehicle.availability}</p>

                    <p className="text-gray-700"><span className="font-bold text-[#778da9]">Owner:</span> {vehicle.owner}</p>

                    <p className="text-[#778da9] mt-4">{vehicle.description || "No additional description available."}</p>
                   
                    {reviews.map(r => (
                        <div key={r._id} className="border-gray-400 border p-2 mt-2 rounded">
                            <p className="font-bold text-[#778da9]">{r.userName}</p>

                            <div className="flex text-yellow-500">
                                {[...Array(r.rating)].map((_, i) => (
                                    <FaStar key={i} />
                                ))}
                            </div>

                            <p className="text-gray-500">{r.comment}</p>
                        </div>
                    ))}

                    <button onClick={handleBooking} className="mt-auto w-full bg-linear-to-r from-[#415a77] to-[#778da9] hover:opacity-90 text-sm text-white py-2 px-6 rounded-md font-semibold transition border border-[#596159]">Book Now</button>
                </div>
            </div>
        </div>
    )
};

export default VehicleDetails;
