import React, { use } from "react";
import { toast, ToastContainer } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";
import { motion } from "framer-motion";

const AddVehicle = () => {
    const { user } = use(AuthContext);

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            vehicleName: e.target.vehicleName.value,
            owner: e.target.owner.value,
            category: e.target.category.value,
            pricePerDay: Number(e.target.pricePerDay.value),
            location: e.target.location.value,
            availability: e.target.availability.value,
            description: e.target.description.value,
            ratings: Number(e.target.ratings.value),
            yearOfManufacture: e.target.yearOfManufacture.value,
            coverImage: e.target.coverImage.value,
            userEmail: user?.email,
            createdAt: new Date(),
        };

        fetch("https://travel-ease-server-phi.vercel.app/vehicles", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        })
            .then((res) => res.json())
            .then(() => {
                toast.success("Vehicle added successfully!");
                e.target.reset();
            })
            .catch((err) => {
                toast.error("Unexpected Error Occurred!");
                console.error(err);
            });
    };

    return (
        <div className="py-12 px-4 md:px-10">

            <ToastContainer />

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-4xl font-bold text-blue-400 mt-8 mb-8"
            >
                Add Vehicle
            </motion.h1>

            {/* Form Container */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-6xl mx-auto p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl"
            >

                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-10">

                    {/* LEFT */}
                    <div className="space-y-5">

                        <h2 className="text-xl font-semibold text-white mb-3">
                            Vehicle Information
                        </h2>

                        <Input label="Vehicle Name" name="vehicleName" />
                        <Textarea label="Description" name="description" />

                        <div className="grid grid-cols-2 gap-4">

                            <Select label="Category" name="category">
                                <option>Sedan</option>
                                <option>SUV</option>
                                <option>Electric</option>
                                <option>Van</option>
                                <option>Cycle</option>
                            </Select>

                            <Input label="Year" name="yearOfManufacture" type="number" />
                        </div>

                        <Input label="Ratings (0-5)" name="ratings" type="number" />
                        <Input label="Cover Image URL" name="coverImage" type="url" />

                    </div>

                    {/* RIGHT */}
                    <div className="space-y-5">

                        <h2 className="text-xl font-semibold text-white mb-3">
                            Owner & Rental Details
                        </h2>

                        <Input label="Owner Name" name="owner" />

                        <Input
                            label="Owner Email"
                            name="userEmail"
                            value={user?.email || ""}
                            readOnly
                        />

                        <Input label="Price Per Day (BDT)" name="pricePerDay" type="number" />
                        <Input label="Location" name="location" />

                        <Select label="Availability" name="availability">
                            <option>Available</option>
                            <option>Booked</option>
                        </Select>

                    </div>

                    {/* BUTTON */}
                    <div className="md:col-span-2 flex justify-center mt-6">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            className="px-8 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold shadow-lg transition"
                        >
                            Add Vehicle
                        </motion.button>
                    </div>

                </form>
            </motion.div>
        </div>
    );
};

export default AddVehicle;

/* Reusable components */
const Input = ({ label, ...props }) => (
    <div>
        <label className="text-sm text-gray-300">{label}</label>
        <input
            {...props}
            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blue-400 outline-none"
        />
    </div>
);

const Textarea = ({ label, ...props }) => (
    <div>
        <label className="text-sm text-gray-300">{label}</label>
        <textarea
            {...props}
            rows="3"
            className="w-full mt-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blue-400 outline-none"
        />
    </div>
);

const Select = ({ label, children, ...props }) => (
    <div>
        <label className="text-sm text-gray-300">{label}</label>

        <select
            {...props}
            className="w-full mt-1 px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-white focus:border-blue-400 outline-none"
        >
            {children}
        </select>
    </div>
);