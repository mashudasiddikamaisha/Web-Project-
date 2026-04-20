import React, { useState, useEffect } from "react";
import useVehicles from "../Hooks/useVehicles";
import VehicleCard from "../Components/VehicleCard";
import Loading from "./Loading";
import Error404 from "./Error404";
import { motion } from "framer-motion";

const AllVehiclesPage = () => {
    const { vehicles, loading, error } = useVehicles();
    const [filteredVehicles, setFilteredVehicles] = useState([]);
    const [sortOption, setSortOption] = useState("");

    useEffect(() => {
        setFilteredVehicles(vehicles);
    }, [vehicles]);

    useEffect(() => {
        let sorted = [...vehicles];

        if (sortOption === "LowToHigh") {
            sorted.sort((a, b) => a.pricePerDay - b.pricePerDay);
        } else if (sortOption === "HighToLow") {
            sorted.sort((a, b) => b.pricePerDay - a.pricePerDay);
        }

        setFilteredVehicles(sorted);
    }, [sortOption, vehicles]);

    if (loading) return <Loading />;
    if (error) return <Error404 />;

    return (
        <div className="px-6 mt-8 md:px-10 py-10">

            <div className="flex justify-end mb-8">

                <select
                    onChange={(e) => setSortOption(e.target.value)}
                    className="px-4 py-2 rounded-lg bg-black/40 border border-white/10 text-white focus:border-blue-400 outline-none"
                >
                    <option value="">Sort By Price</option>
                    <option value="LowToHigh">Price: Low → High</option>
                    <option value="HighToLow">Price: High → Low</option>
                </select>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {filteredVehicles.map((vehicle, index) => (
                    <motion.div
                        key={vehicle._id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <VehicleCard vehicle={vehicle} />
                    </motion.div>
                ))}

            </div>
        </div>
    );
};

export default AllVehiclesPage;
