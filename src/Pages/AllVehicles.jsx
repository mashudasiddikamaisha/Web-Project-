import React, { useState, useEffect } from "react";
import useVehicles from "../Hooks/useVehicles";
import VehicleCard from "../Components/VehicleCard";
import { FaSortDown } from "react-icons/fa6";
import Loading from "./Loading";
import Error404 from "./Error404";

const AllVehiclesPage = () => {
const { vehicles, loading, error } = useVehicles();
const [filteredVehicles, setFilteredVehicles] = useState([]);
const [sortOption, setSortOption] = useState("");

useEffect(() => {  
    setFilteredVehicles(vehicles);  
}, [vehicles]);  

useEffect(() => {  
    const sortedVehicles = [...filteredVehicles];  

    if (sortOption === "LowToHigh") {  
        sortedVehicles.sort((a, b) => a.pricePerDay - b.pricePerDay);  
    } else if (sortOption === "HighToLow") {  
        sortedVehicles.sort((a, b) => b.pricePerDay - a.pricePerDay);  
    } 

    setFilteredVehicles(sortedVehicles);  
}, [sortOption]);  



if (loading) return <Loading></Loading>;  
if (error) return <Error404></Error404>  

return (  
    <div className="p-6">  
        <h1 className="text-3xl font-bold mb-4">All Vehicles</h1>  

        {/* Filters & Sort */}  
        <div className="flex flex-wrap gap-4 mb-6">  
           <select onChange={(e) => setSortOption(e.target.value)} className="p-2 border rounded">  
                <option value="">Sort By <FaSortDown size={24} /></option>  
                <option value="LowToHigh">Price: Low to High</option>  
                <option value="HighToLow">Price: High to Low</option>  
            </select>  
        </div>  

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">  
            {filteredVehicles.map(vehicle => (  
                <VehicleCard key={vehicle._id} vehicle={vehicle} />  
            ))}  
        </div>  
    </div>  
)};

export default AllVehiclesPage;
