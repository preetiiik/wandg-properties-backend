// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import AdminLayout from "../Component/AdminLayout";
// import Baseurl from "../../Baseurl";

// const PendingProperties = () => {
//     const [properties, setProperties] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     const [actionLoading, setActionLoading] = useState(null);

//     const token = localStorage.getItem("adminToken");

//     // ✅ GET Pending Properties
//     const getPendingProperties = async () => {
//         try {
//             const res = await axios.get(
//                 `${Baseurl}/api/property/admin/pending`,
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             setProperties(res.data || []);
//         } catch (err) {
//             console.error(err);
//             setError("Failed to fetch pending properties");
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ✅ APPROVE PROPERTY
//     const handleApprove = async (id) => {
//         try {
//             setActionLoading(id);

//             await axios.put(
//                 `${Baseurl}/api/property/admin/approve/${id}`,
//                 {},
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             // Refresh list
//             getPendingProperties();
//         } catch (err) {
//             console.error(err);
//             alert("Approve failed");
//         } finally {
//             setActionLoading(null);
//         }
//     };

//     // ✅ REJECT PROPERTY
//     const handleReject = async (id) => {
//         try {
//             const reason = prompt("Enter rejection reason:");

//             if (!reason) return;

//             setActionLoading(id);

//             await axios.put(
//                 `${Baseurl}/api/property/admin/reject/${id}`,
//                 {
//                     reason: reason || "Property does not meet our standards",
//                 },
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             // Refresh list
//             getPendingProperties();
//         } catch (err) {
//             console.error(err);
//             alert("Reject failed");
//         } finally {
//             setActionLoading(null);
//         }
//     };

//     useEffect(() => {
//         getPendingProperties();
//     }, []);

//     return (
//         <AdminLayout>
//             <h2 className="text-xl font-bold mb-4">Pending Properties</h2>

//             {/* Loading */}
//             {loading && (
//                 <div className="text-center py-10 text-gray-500">
//                     Loading properties...
//                 </div>
//             )}

//             {/* Error */}
//             {error && (
//                 <div className="text-center text-red-500 py-4">{error}</div>
//             )}

//             {/* Properties */}
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//                 {!loading &&
//                     properties?.map((item) => (
//                         <div
//                             key={item._id}
//                             className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col"
//                         >
//                             {/* Image */}
//                             <img
//                                 src={item.images?.[0]}
//                                 alt="property"
//                                 className="w-full h-48 object-cover"
//                             />

//                             {/* Content */}
//                             <div className="p-4 flex flex-col gap-2 flex-1">

//                                 <h3 className="text-lg font-bold">
//                                     {item.basicDetails?.title}
//                                 </h3>

//                                 <p className="text-sm text-gray-600">
//                                     {item.location?.area}, {item.location?.village},{" "}
//                                     {item.location?.district}
//                                 </p>

//                                 <p className="text-red-600 font-bold text-lg">
//                                     ₹ {item.pricing?.price}
//                                 </p>

//                                 <div className="text-sm text-gray-600">
//                                     <p><strong>Owner:</strong> {item.user?.name}</p>
//                                 </div>

//                                 {/* Buttons */}
//                                 <div className="flex gap-2 mt-auto pt-3">

//                                     {/* Approve */}
//                                     <button
//                                         onClick={() => handleApprove(item._id)}
//                                         disabled={actionLoading === item._id}
//                                         className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
//                                     >
//                                         {actionLoading === item._id
//                                             ? "Processing..."
//                                             : "Approve"}
//                                     </button>

//                                     {/* Reject */}
//                                     <button
//                                         onClick={() => handleReject(item._id)}
//                                         disabled={actionLoading === item._id}
//                                         className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
//                                     >
//                                         Reject
//                                     </button>

//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//             </div>

//             {/* No Data */}
//             {!loading && properties.length === 0 && (
//                 <div className="text-center text-gray-500 mt-10">
//                     No pending properties
//                 </div>
//             )}
//         </AdminLayout>
//     );
// };

// export default PendingProperties;

import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../Component/AdminLayout";
import Baseurl from "../../Baseurl";
import Swal from "sweetalert2";
import {
    Ruler, HardDrive, Truck, ArrowUpDown, MapPin,
    Home, Flame, Layers, Wrench, Zap,
    ArrowLeftRight, CheckCircle, Building2, Bath,
    Car, Square, Bed, ShowerHead, HelpCircle,
    Compass, Hammer, Tag, Trees, Map,
    Pencil, Trash2
} from "lucide-react";
import { useNavigate } from "react-router-dom";




const PendingProperties = () => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionLoading, setActionLoading] = useState(null);
    const [selectedProperty, setSelectedProperty] = useState(null); // ✅ NEW
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const navigate = useNavigate();

    const specificationIcons = {
        "Warehouse Size": Ruler,
        "Floor Load Capacity": HardDrive,
        "No. Of Dock": Truck,
        "Height": ArrowUpDown,
        "Center": MapPin,
        "Ceiling Type": Home,
        "Fire NOC": Flame,
        "Floor Type": Layers,
        "Maintenance": Wrench,
        "Power": Zap,
        "Side": ArrowLeftRight,
        "Suitable For": CheckCircle,
        "floor": Building2,
        "washrooms": ShowerHead,
        "parking": Car,
        "Size": Square,
        "Bedrooms": Bed,
        "Bathrooms": Bath,
        "Area": Square,
        "Road Facing": Compass,
        "Length": Ruler,
        "Breadth": ArrowLeftRight,
        "Building Constructed": Hammer,
        "Property Ideal For": Tag,
        "Acres": Trees,
        "Zone/Belt": Map,
    };

    const getPropertyTypeLabel = (type) => {
        switch (type?.toLowerCase()) {
            case "office_space": return "Commercial & Office Space";
            case "commercial_land": return "Commercial Land";
            case "industrial_land": return "Industrial Land";
            case "agriculture": return "Agriculture Land";
            case "warehouse": return "Warehouse";
            default: return type?.replace("_", " ");
        }
    };

    const getTypeStyles = (type) => {
        switch (type?.toLowerCase()) {
            case "office_space": return "bg-blue-50 text-blue-700 border-blue-200";
            case "commercial_land": return "bg-purple-50 text-purple-700 border-purple-200";
            case "industrial_land": return "bg-amber-50 text-amber-700 border-amber-200";
            case "agriculture": return "bg-emerald-50 text-emerald-700 border-emerald-200";
            case "warehouse": return "bg-indigo-50 text-indigo-700 border-indigo-200";
            default: return "bg-gray-50 text-gray-700 border-gray-200";
        }
    };

    const getStatusStyles = (status) => {
        switch (status?.toLowerCase()) {
            case "approved": return "bg-green-50 text-green-700 border-green-200";
            case "pending": return "bg-yellow-50 text-yellow-700 border-yellow-200";
            case "rejected": return "bg-red-50 text-red-700 border-red-200";
            default: return "bg-gray-50 text-gray-700 border-gray-200";
        }
    };

    const getButtonStyles = (type) => {
        switch (type?.toLowerCase()) {
            case "office_space": return "bg-blue-600 hover:bg-blue-700 shadow-blue-100";
            case "commercial_land": return "bg-purple-600 hover:bg-purple-700 shadow-purple-100";
            case "industrial_land": return "bg-amber-600 hover:bg-amber-700 shadow-amber-100";
            case "agriculture": return "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100";
            case "warehouse": return "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100";
            default: return "bg-red-600 hover:bg-red-700 shadow-red-100";
        }
    };





    const token = localStorage.getItem("adminToken");

    // ✅ GET Pending Properties
    const getPendingProperties = async () => {
        try {
            const res = await axios.get(
                `${Baseurl}/api/property/admin/pending`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setProperties(res.data || []);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch pending properties");
        } finally {
            setLoading(false);
        }
    };

    // ✅ APPROVE PROPERTY
    const handleApprove = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You want to approve this property?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#16a34a",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Approve",
        });

        if (!result.isConfirmed) return;

        try {
            setActionLoading(id);

            await axios.put(
                `${Baseurl}/api/property/admin/approve/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            await Swal.fire({
                icon: "success",
                title: "Approved!",
                timer: 1500,
                showConfirmButton: false,
            });

            getPendingProperties();
        } catch (err) {
            console.error(err);

            Swal.fire({
                icon: "error",
                title: "Approve failed",
            });
        } finally {
            setActionLoading(null);
        }
    };

    // ✅ REJECT PROPERTY
    const handleReject = async (id) => {
        const { value: reason } = await Swal.fire({
            title: "Reject Property",
            input: "text",
            inputLabel: "Enter rejection reason",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            confirmButtonText: "Reject",
        });

        if (!reason) return;

        try {
            setActionLoading(id);

            await axios.put(
                `${Baseurl}/api/property/admin/reject/${id}`,
                {
                    reason: reason || "Property does not meet our standards",
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            await Swal.fire({
                icon: "success",
                title: "Rejected!",
                timer: 1500,
                showConfirmButton: false,
            });

            getPendingProperties();
        } catch (err) {
            console.error(err);

            Swal.fire({
                icon: "error",
                title: "Reject failed",
            });
        } finally {
            setActionLoading(null);
        }
    };

    useEffect(() => {
        getPendingProperties();
    }, []);

    // ✅ DELETE PROPERTY
    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You want to delete this property? This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            try {
                setActionLoading(id);
                await axios.delete(`${Baseurl}/api/property/delete/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                Swal.fire({
                    icon: "success",
                    title: "Deleted!",
                    text: "Property has been deleted.",
                    timer: 1500,
                    showConfirmButton: false,
                });
                getPendingProperties(); // Refresh list
            } catch (err) {
                console.error(err);
                Swal.fire("Error!", "Failed to delete property.", "error");
            } finally {
                setActionLoading(null);
            }
        }
    };

    // ✅ NAVIGATE TO EDIT PAGE
    const handleEditClick = (item) => {
        navigate(`/admin/edit-property/${item.propertyType}/${item._id}`);
    };




    return (
        <AdminLayout>
            <h2 className="text-xl font-bold mb-4">Pending Properties</h2>

            {/* Loading */}
            {loading && (
                <div className="text-center py-10 text-gray-500">
                    Loading properties...
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="text-center text-red-500 py-4">{error}</div>
            )}

            {/* Properties */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {!loading &&
                    properties?.map((item) => (
                        <div
                            key={item._id}
                            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col relative group"
                        >
                            {/* Actions Overlay */}
                            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleEditClick(item);
                                    }}
                                    className="p-2 bg-white/90 backdrop-blur shadow-sm rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition"
                                >

                                    <Pencil size={14} />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(item._id);
                                    }}
                                    disabled={actionLoading === item._id}
                                    className="p-2 bg-white/90 backdrop-blur shadow-sm rounded-full text-red-600 hover:bg-red-600 hover:text-white transition"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>

                            {/* Image */}
                            <img
                                src={item.images?.[0]}
                                alt="property"
                                className="w-full h-48 object-cover"
                            />

                            {/* Content */}
                            <div className="p-4 flex flex-col gap-2 flex-1">

                                <h3 className="text-lg font-bold">
                                    {item.basicDetails?.title}
                                </h3>

                                <div className="flex justify-between items-center mb-1">
                                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${getTypeStyles(item.propertyType)}`}>
                                        {getPropertyTypeLabel(item.propertyType)}
                                    </span>
                                </div>


                                <div className="bg-amber-50 px-2 py-1 rounded-md border border-amber-200 mt-1">
                                    <p className="text-xs font-bold text-amber-800 uppercase mb-1">Location</p>
                                    <p className="text-sm text-gray-900 font-medium">
                                        {[item.location?.area, item.location?.village, item.location?.city, item.location?.district].filter(Boolean).join(", ")}
                                    </p>
                                </div>

                                <p className="text-red-600 font-bold text-lg">
                                    ₹ {item.pricing?.price}
                                </p>

                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] mt-2 border-t pt-2 text-gray-600">
                                    {item.specifications && Object.entries(item.specifications).map(([key, value]) => {
                                        const Icon = specificationIcons[key] || HelpCircle;
                                        return value && (
                                            <span key={key} className="flex items-center gap-1">
                                                <Icon size={12} className="text-red-500" />
                                                <span className="font-medium text-gray-800">{key}:</span> {value}
                                            </span>
                                        );
                                    })}
                                </div>



                                <div className="bg-blue-50 px-2 py-1 rounded-md border border-blue-200 mt-2">
                                    <p className="text-[10px] font-bold text-blue-800 uppercase">Full Address</p>
                                    <p className="text-xs text-gray-700">
                                        {item.location?.fullAddress}
                                    </p>
                                </div>

                                <div className="text-sm text-gray-600">
                                    <p><strong>Owner:</strong> {item.user?.name}</p>
                                </div>

                                {/* ✅ View Details Button */}
                                <button
                                    onClick={() => setSelectedProperty(item)}
                                    className={`mt-2 text-white py-2 rounded-lg transition shadow-md font-medium ${getButtonStyles(item.propertyType)}`}
                                >
                                    View Details
                                </button>


                                {/* Buttons */}
                                <div className="flex gap-2 mt-auto pt-3">

                                    <button
                                        onClick={() => handleApprove(item._id)}
                                        disabled={actionLoading === item._id}
                                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
                                    >
                                        {actionLoading === item._id
                                            ? "Processing..."
                                            : "Approve"}
                                    </button>

                                    <button
                                        onClick={() => handleReject(item._id)}
                                        disabled={actionLoading === item._id}
                                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                                    >
                                        Reject
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))}
            </div>

            {/* No Data */}
            {!loading && properties.length === 0 && (
                <div className="text-center text-gray-500 mt-10">
                    No pending properties
                </div>
            )}

            {/* ================= MODAL ================= */}
            {selectedProperty && (
                <div className="fixed inset-0 bg-[#00000082] backdrop-blur-[10px] flex items-center justify-center z-50 px-4">
                    <div className="bg-white w-full max-w-3xl rounded-xl p-6 overflow-y-auto max-h-[90vh]">

                        {/* Close */}
                        <div className="flex justify-between mb-4">
                            <h2 className="text-xl font-bold">Property Details</h2>
                            <button
                                onClick={() => setSelectedProperty(null)}
                                className="text-red-600 font-bold text-lg"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="flex overflow-x-auto gap-4 snap-x snap-mandatory scrollbar-hide mb-4 cursor-grab active:cursor-grabbing">
                            {selectedProperty.images?.map((img, idx) => (
                                <div key={idx} className="w-full h-72 flex-shrink-0 snap-center">
                                    <img
                                        src={img}
                                        className="w-full h-full object-cover rounded-xl shadow-inner shadow-black/20"
                                    />
                                </div>
                            ))}
                            {(!selectedProperty.images || selectedProperty.images.length === 0) && (
                                <div className="w-full h-72 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 font-medium">
                                    No Image Available
                                </div>
                            )}
                        </div>


                        {/* Details */}
                        <div className="space-y-6 text-sm">
                            {/* Basic Details Section */}
                            <section>
                                <h3 className="text-lg font-semibold border-b pb-2 mb-3 text-gray-800">Basic Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                    {selectedProperty.name && (
                                        <p><strong>Name:</strong> {selectedProperty.name}</p>
                                    )}

                                    {selectedProperty.number && (
                                        <p><strong>Number:</strong> {selectedProperty.number}</p>
                                    )}
                                    <p><strong>Property Type:</strong> <span className="capitalize">{getPropertyTypeLabel(selectedProperty.propertyType)}</span></p>
                                    <p><strong>Status:</strong> <span className={`px-2 py-0.5 rounded text-xs font-bold border ${getStatusStyles(selectedProperty.status)}`}>{selectedProperty.status}</span></p>
                                    {selectedProperty.basicDetails && Object.entries(selectedProperty.basicDetails).map(([key, value]) => (
                                        typeof value !== 'object' && value && (
                                            <p key={key}><strong className="capitalize">{key.replace(/([A-Z])/g, ' $1')}:</strong> {value}</p>
                                        )
                                    ))}
                                </div>
                            </section>

                            <hr />

                            {/* Pricing Section */}
                            <section className="bg-red-50 p-4 rounded-xl border border-red-100 shadow-sm">
                                <h3 className="text-lg font-bold border-b border-red-200 pb-2 mb-3 text-red-800 flex items-center gap-2">
                                    <Tag size={20} />
                                    Pricing Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <p className="text-red-600 font-extrabold text-2xl md:col-span-2">
                                        Price: ₹ {selectedProperty.pricing?.price}
                                    </p>
                                    {selectedProperty.pricing && Object.entries(selectedProperty.pricing).map(([key, value]) => (
                                        key !== 'price' && value && (
                                            <p key={key} className="bg-white/50 p-2 rounded border border-red-100">
                                                <strong className="capitalize text-red-900">
                                                    {
                                                        key === 'rentPerArea'
                                                            ? `${selectedProperty.basicDetails?.listingType === "sale" ? "Price" : "Rent"} Per ${selectedProperty.specifications?.['Area Type'] || "Area"}`
                                                            : key.replace(/([A-Z])/g, ' $1')
                                                    }:
                                                </strong>
                                                <span className="ml-2 font-medium text-gray-800">
                                                    {value}
                                                </span>
                                            </p>
                                        )
                                    ))}
                                </div>
                            </section>

                            <hr />

                            {/* Location Section */}
                            <section>
                                <h3 className="text-lg font-semibold border-b pb-2 mb-3 text-gray-800">Location Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {selectedProperty.location && Object.entries(selectedProperty.location).map(([key, value]) => {
                                        // Filter hissa and hobli based on propertyType
                                        if ((key === 'hissa' || key === 'hobli') && selectedProperty.propertyType !== 'agriculture') {
                                            return null;
                                        }

                                        return (key !== '_id' && key !== '__v') && (
                                            <p
                                                key={key}
                                                className={`${key === 'fullAddress' || key === 'area' ? 'md:col-span-2 bg-amber-50 p-2 rounded border border-amber-200 font-bold' : ''}`}
                                            >
                                                <strong className="capitalize text-gray-700">{key.replace(/([A-Z])/g, ' $1')}:</strong> {value || "N/A"}
                                            </p>
                                        );
                                    })}
                                </div>
                            </section>

                            {selectedProperty.specifications && Object.keys(selectedProperty.specifications).length > 0 && (
                                <>
                                    <hr />
                                    {/* Specifications Section */}
                                    <section>
                                        <h3 className="text-lg font-semibold border-b pb-2 mb-3 text-gray-800">Specifications</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {Object.entries(selectedProperty.specifications).map(([key, value]) => {
                                                const Icon = specificationIcons[key] || HelpCircle;
                                                return value && (
                                                    <p key={key} className="flex items-center gap-2">
                                                        <Icon size={16} className="text-red-500" />
                                                        <strong>{key}:</strong> {value}
                                                    </p>
                                                );
                                            })}
                                        </div>
                                    </section>
                                </>
                            )}

                            <hr />

                            {/* Owner Section */}
                            <section>
                                <h3 className="text-lg font-semibold border-b pb-2 mb-3 text-gray-800">Owner Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                                    <p><strong>Name:</strong> {selectedProperty.user?.name}</p>
                                    <p><strong>Email:</strong> {selectedProperty.user?.email}</p>
                                    <p><strong>Created At:</strong> {new Date(selectedProperty.createdAt).toLocaleString()}</p>
                                    {selectedProperty.updatedAt && (
                                        <p><strong>Last Updated:</strong> {new Date(selectedProperty.updatedAt).toLocaleString()}</p>
                                    )}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default PendingProperties;