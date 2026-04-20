
import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const VehicleCard = ({ vehicle }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4 }}
            className="bg-black/40 backdrop-blur-md border border-white/10 text-white rounded-2xl overflow-hidden w-full max-w-sm shadow-lg hover:shadow-2xl transition"
        >

            <div className="overflow-hidden">
                <motion.img
                    src={vehicle.coverImage}
                    alt={vehicle.vehicleName}
                    className="h-48 w-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.4 }}
                />
            </div>

            <div className="p-4">

                <h2 className="text-xl font-semibold mb-1">
                    {vehicle.vehicleName}
                </h2>

                <p className="text-sm text-gray-300">
                    Category: <span className="text-blue-400">{vehicle.category}</span>
                </p>

                <p className="text-sm text-gray-300">
                    Location: <span className="text-white">{vehicle.location}</span>
                </p>

                <p className="text-lg font-bold mt-2 text-blue-400">
                    ${vehicle.pricePerDay} / day
                </p>

                <p
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${vehicle.availability === "Available"
                            ? "bg-green-500/20 text-green-300"
                            : "bg-red-500/20 text-red-300"
                        }`}
                >
                    {vehicle.availability}
                </p>

                <div className="flex gap-2 mt-4">

                    <Link className="w-1/2" to={`/vehicleDetails/${vehicle._id}`}>
                        <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium shadow-lg transition"
                        >
                            Details
                        </motion.button>
                    </Link>

                    <Link className="w-1/2" to={`/review/${vehicle._id}`}>
                        <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white py-2 rounded-lg text-sm font-medium transition"
                        >
                            Review
                        </motion.button>
                    </Link>

                </div>

            </div>
        </motion.div>
    );
};

export default VehicleCard;
