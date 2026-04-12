import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const VehicleCard = ({ vehicle }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.4 }}
            className="bg-linear-to-br from-[#1b263b]/90 via-[#415a77]/90 to-[#778da9]/90
                backdrop-blur-md border border-white/10 text-white rounded-xl overflow-hidden
                w-full max-w-sm shadow-lg hover:shadow-2xl transition">

            <motion.img
                src={vehicle.coverImage}
                alt={vehicle.vehicleName}
                className="h-48 w-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
            />


            <div className="p-4">
                <h2 className="text-xl font-semibold mb-1">
                    {vehicle.vehicleName}
                </h2>

                <p className="text-gray-300 text-sm">
                    Category: <span className="text-white">{vehicle.category}</span>
                </p>

                <p className="text-gray-300 text-sm">
                    Location: <span className="text-white">{vehicle.location}</span>
                </p>


                <p className="text-lg font-bold mt-2 text-[#cbd5e1]">
                    ${vehicle.pricePerDay} / day
                </p>

                <p
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                        vehicle.availability === "Available"
                            ? "bg-green-500/20 text-green-300"
                            : "bg-red-500/20 text-red-300"
                    }`}
                >
                    {vehicle.availability}
                </p>

                <div className="flex gap-2 mt-4">
                    <Link className="w-1/2" to={`/vehicleDetails/${vehicle._id}`}>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            className="w-full bg-linear-to-r from-[#415a77] to-[#778da9]
                                hover:opacity-90 text-white py-2 rounded-md text-sm font-medium
                                transition">Details</motion.button>
                    </Link>

                    <Link className="w-1/2" to={`/review/${vehicle._id}`}>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            className="w-full bg-white/10 hover:bg-white/20 border border-white/20
                                text-white py-2 rounded-md text-sm font-medium transition">Review</motion.button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default VehicleCard;