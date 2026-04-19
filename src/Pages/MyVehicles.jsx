import React, { useEffect, useState, use } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";

const MyVehicles = () => {
  const { user } = use(AuthContext);
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(
        `https://travel-ease-server-phi.vercel.app/vehicles?userEmail=${user.email}`,
        {
          headers: {
            authorization: `Bearer ${user.accessToken}`,
          },
        }
      )
        .then((res) => res.json())
        .then((data) => setVehicles(data));
    }
  }, [user]);

  const handleDeleteVehicle = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will delete the vehicle permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3b82f6",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(
          `https://travel-ease-server-phi.vercel.app/vehicles/${_id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire("Deleted!", "Vehicle has been removed.", "success");
              setVehicles((prev) =>
                prev.filter((v) => v._id !== _id)
              );
            }
          });
      }
    });
  };

  return (
    <div className="min-h-screen px-4 py-10 bg-gradient-to-br from-[#233452] via-[#415a77] to-[#778da9]">

      {/* Title */}
      <h3 className="text-2xl font-bold text-center text-blue-400 mt-8 mb-6">
        My Vehicles: {vehicles.length}
      </h3>

      {/* TABLE (desktop) */}
      <div className="hidden md:block max-w-6xl mx-auto overflow-x-auto">
        <table className="w-full text-white border border-white/10 rounded-xl overflow-hidden backdrop-blur-xl bg-white/10">

          <thead className="text-blue-400 border-b border-white/10">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Vehicle</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Location</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {vehicles.map((vehicle, index) => (
              <tr
                key={vehicle._id}
                className="border-t border-white/10 hover:bg-white/5 transition"
              >
                <td className="p-3">{index + 1}</td>

                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={vehicle.coverImage}
                      className="w-12 h-12 rounded-lg object-cover"
                      alt=""
                    />
                    <div>
                      <p className="font-semibold text-white">
                        {vehicle.vehicleName}
                      </p>
                      <p className="text-xs text-gray-300">
                        Owner: {vehicle.owner}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="text-gray-200">{vehicle.category}</td>
                <td className="text-gray-200">${vehicle.pricePerDay}</td>
                <td className="text-gray-200">{vehicle.location}</td>

                <td className="p-3 flex gap-2 flex-wrap">
                  <Link to={`/vehicleDetails/${vehicle._id}`}>
                    <button className="px-4 py-1 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm transition">
                      View
                    </button>
                  </Link>

                  <Link to={`/update-vehicle/${vehicle._id}`}>
                    <button className="px-4 py-1 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm transition">
                      Update
                    </button>
                  </Link>

                  <button
                    onClick={() => handleDeleteVehicle(vehicle._id)}
                    className="px-4 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden space-y-4 mt-6 max-w-xl mx-auto">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle._id}
            className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-4 text-white"
          >
            <div className="flex gap-3">
              <img
                src={vehicle.coverImage}
                className="w-24 h-24 rounded-xl object-cover"
                alt=""
              />

              <div>
                <h2 className="text-lg font-semibold text-blue-400">
                  {vehicle.vehicleName}
                </h2>
                <p className="text-sm text-gray-300">
                  Owner: {vehicle.owner}
                </p>
                <p className="text-sm text-gray-300">
                  {vehicle.category}
                </p>
                <p className="text-sm text-gray-300">
                  ${vehicle.pricePerDay} / day
                </p>
                <p className="text-sm text-gray-300">
                  {vehicle.location}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <Link to={`/vehicleDetails/${vehicle._id}`}>
                <button className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition">
                  View
                </button>
              </Link>

              <Link to={`/update-vehicle/${vehicle._id}`}>
                <button className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition">
                  Update
                </button>
              </Link>

              <button
                onClick={() => handleDeleteVehicle(vehicle._id)}
                className="w-full py-2 rounded-lg bg-red-500 hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyVehicles;