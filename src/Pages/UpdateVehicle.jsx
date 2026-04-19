import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import Loading from "./Loading";
import { motion } from "framer-motion";

const UpdateVehicle = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [vehicle, setVehicle] = useState(null);
    const [formData, setFormData] = useState({
        vehicleName: "",
        owner: "",
        category: "",
        pricePerDay: "",
        coverImage: "",
        location: "",
    });

    useEffect(() => {
        fetch(`https://travel-ease-server-phi.vercel.app/vehicles/${id}`)
            .then((res) => res.json())
            .then((data) => {
                const v = data.result;
                setVehicle(v);

                setFormData({
                    vehicleName: v?.vehicleName || "",
                    owner: v?.owner || "",
                    category: v?.category || "",
                    pricePerDay: v?.pricePerDay || "",
                    coverImage: v?.coverImage || "",
                    location: v?.location || "",
                });
            })
            .catch(() => {
                toast.error("Failed to fetch vehicle data");
            });
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(
                `https://travel-ease-server-phi.vercel.app/vehicles/${id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await res.json();

            if (data.modifiedCount > 0) {
                toast.success("Vehicle updated!");

                setTimeout(() => {
                    navigate("/my-vehicles");
                }, 1200);
            } else {
                toast("No changes made");
            }
        } catch (err) {
            toast.error("Update failed");
        }
    };

    if (!vehicle) return <Loading />;

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#1b263b] via-[#415a77] to-[#778da9]">

            <Toaster position="top-right" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 text-white"
            >
                <h2 className="text-3xl font-bold mt-12 text-center text-blue-400 mb-6">
                    Update Vehicle
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Vehicle Name */}
                    <Input label="Vehicle Name" name="vehicleName" value={formData.vehicleName} onChange={handleChange} />

                    {/* Owner */}
                    <Input label="Owner Name" name="owner" value={formData.owner} onChange={handleChange} />

                    {/* Category */}
                    <Input label="Category" name="category" value={formData.category} onChange={handleChange} />

                    {/* Price */}
                    <Input label="Price Per Day" name="pricePerDay" type="number" value={formData.pricePerDay} onChange={handleChange} />

                    {/* Image */}
                    <Input label="Cover Image URL" name="coverImage" value={formData.coverImage} onChange={handleChange} />

                    {/* Location */}
                    <Input label="Location" name="location" value={formData.location} onChange={handleChange} />

                    {/* Submit */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
                    >
                        Save Changes
                    </motion.button>

                </form>
            </motion.div>
        </div>
    );
};

export default UpdateVehicle;


/* Reusable Input */
const Input = ({ label, ...props }) => (
    <div>
        <label className="text-sm text-gray-300">{label}</label>
        <input
            {...props}
            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white outline-none focus:border-blue-400"
        />
    </div>
);