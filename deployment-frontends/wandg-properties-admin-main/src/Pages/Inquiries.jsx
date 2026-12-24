import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../Component/AdminLayout";
import Baseurl from "../../Baseurl";
import Swal from "sweetalert2";
import { MessageSquare, Phone, User, Calendar, ExternalLink, CheckCircle, Clock, Eye } from "lucide-react";

const Inquiries = () => {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionLoading, setActionLoading] = useState(null);
    const [selectedInquiry, setSelectedInquiry] = useState(null);

    const token = localStorage.getItem("adminToken");

    // ✅ GET Inquiries
    const getInquiries = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${Baseurl}/api/inquiry`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setInquiries(res.data || []);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch inquiries");
        } finally {
            setLoading(false);
        }
    };

    // ✅ UPDATE STATUS
    const updateStatus = async (id, status) => {
        try {
            setActionLoading(id);
            await axios.put(
                `${Baseurl}/api/inquiry/${id}/status`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            await Swal.fire({
                icon: "success",
                title: `Status updated to ${status}`,
                timer: 1500,
                showConfirmButton: false,
            });

            // Refresh the list
            getInquiries();
        } catch (err) {
            console.error(err);
            Swal.fire({
                icon: "error",
                title: "Update failed",
                text: err.response?.data?.message || "Something went wrong",
            });
        } finally {
            setActionLoading(null);
        }
    };

    useEffect(() => {
        getInquiries();
    }, []);

    const getStatusStyle = (status) => {
        switch (status) {
            case "pending":
                return "bg-yellow-100 text-yellow-700 border-yellow-200";
            case "viewed":
                return "bg-blue-100 text-blue-700 border-blue-200";
            case "contacted":
                return "bg-purple-100 text-purple-700 border-purple-200";
            case "resolved":
                return "bg-green-100 text-green-700 border-green-200";
            default:
                return "bg-gray-100 text-gray-700 border-gray-200";
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case "pending":
                return <Clock size={14} className="mr-1" />;
            case "viewed":
                return <Eye size={14} className="mr-1" />;
            case "contacted":
                return <Phone size={14} className="mr-1" />;
            case "resolved":
                return <CheckCircle size={14} className="mr-1" />;
            default:
                return null;
        }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Property Inquiries</h2>
                        <p className="text-slate-500 text-sm">Manage and respond to user inquiries for properties.</p>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 text-sm font-medium text-slate-600">
                        Total: {inquiries.length}
                    </div>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
                        <p className="text-gray-500 font-medium">Fetching inquiries...</p>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-center">
                        {error}
                        <button onClick={getInquiries} className="block mx-auto mt-2 underline font-bold">Try Again</button>
                    </div>
                )}

                {/* Inquiries List */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {!loading &&
                        inquiries.map((inquiry) => (
                            <div
                                key={inquiry._id}
                                className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col group"
                            >
                                {/* Inquiry Header */}
                                <div className="p-5 border-b border-gray-50 bg-slate-50/50">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold">
                                                {inquiry.fullName?.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-800">{inquiry.fullName}</h3>
                                                <p className="text-xs text-slate-500 flex items-center gap-1">
                                                    <Calendar size={12} /> {new Date(inquiry.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center ${getStatusStyle(inquiry.status)}`}>
                                            {getStatusIcon(inquiry.status)}
                                            {inquiry.status?.toUpperCase()}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <a href={`tel:${inquiry.phoneNumber}`} className="text-sm text-slate-600 flex items-center gap-2 hover:text-red-600 transition w-fit">
                                            <Phone size={14} /> {inquiry.phoneNumber}
                                        </a>
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="p-5 flex-1">
                                    <div className="flex gap-2 mb-4">
                                        <MessageSquare size={16} className="text-slate-400 mt-1 flex-shrink-0" />
                                        <p className="text-sm text-slate-700 italic">"{inquiry.message}"</p>
                                    </div>

                                    {/* Property mini-card */}
                                    {inquiry.property && (
                                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex gap-3 items-center">
                                            {inquiry.property.images?.[0] && (
                                                <img
                                                    src={inquiry.property.images[0]}
                                                    alt="property"
                                                    className="w-16 h-16 object-cover rounded-lg shadow-sm"
                                                />
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-xs font-bold text-slate-800 truncate">
                                                    {inquiry.property.basicDetails?.title}
                                                </h4>
                                                <p className="text-[10px] text-slate-500 truncate mb-1">
                                                    {inquiry.property.location?.area}, {inquiry.property.location?.district}
                                                </p>
                                                <p className="text-xs font-bold text-red-600">
                                                    ₹ {inquiry.property.pricing?.price?.toLocaleString()}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => setSelectedInquiry(inquiry)}
                                                className="p-1.5 bg-white text-slate-400 hover:text-red-600 rounded-lg border border-slate-200 transition"
                                                title="View Property Info"
                                            >
                                                <ExternalLink size={14} />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="p-5 pt-0 mt-auto">
                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-50">
                                        {inquiry.status !== "viewed" && inquiry.status !== "resolved" && (
                                            <button
                                                onClick={() => updateStatus(inquiry._id, "viewed")}
                                                disabled={actionLoading === inquiry._id}
                                                className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-bold py-2 px-3 rounded-lg transition flex items-center justify-center gap-1"
                                            >
                                                {actionLoading === inquiry._id ? <span className="animate-pulse">...</span> : <><Eye size={14} /> Mark Viewed</>}
                                            </button>
                                        )}
                                        {inquiry.status !== "contacted" && inquiry.status !== "resolved" && (
                                            <button
                                                onClick={() => updateStatus(inquiry._id, "contacted")}
                                                disabled={actionLoading === inquiry._id}
                                                className="flex-1 bg-purple-50 hover:bg-purple-100 text-purple-600 text-xs font-bold py-2 px-3 rounded-lg transition flex items-center justify-center gap-1"
                                            >
                                                {actionLoading === inquiry._id ? <span className="animate-pulse">...</span> : <><Phone size={14} /> Mark Contacted</>}
                                            </button>
                                        )}
                                        {inquiry.status !== "resolved" && (
                                            <button
                                                onClick={() => updateStatus(inquiry._id, "resolved")}
                                                disabled={actionLoading === inquiry._id}
                                                className="flex-1 bg-green-50 hover:bg-green-100 text-green-600 text-xs font-bold py-2 px-3 rounded-lg transition flex items-center justify-center gap-1"
                                            >
                                                {actionLoading === inquiry._id ? <span className="animate-pulse">...</span> : <><CheckCircle size={14} /> Resolve</>}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>

                {/* No Data */}
                {!loading && inquiries.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-4">
                            <MessageSquare size={32} />
                        </div>
                        <p className="text-slate-500 font-medium text-lg">No inquiries found</p>
                        <p className="text-slate-400 text-sm">New inquiries will appear here as they come in.</p>
                    </div>
                )}
            </div>

            {/* Modal for Details */}
            {selectedInquiry && (
                <div className="fixed inset-0 bg-[#00000082] backdrop-blur-[10px] flex items-center justify-center z-50 px-4">
                    <div className="bg-white w-full max-w-2xl rounded-2xl p-8 overflow-y-auto max-h-[90vh] shadow-2xl relative">
                        <button
                            onClick={() => setSelectedInquiry(null)}
                            className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition"
                        >
                            ✕
                        </button>

                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">Inquiry Details</h2>
                            <div className="h-1 w-20 bg-red-600 rounded-full"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <section>
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Inquirer Information</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-slate-700">
                                            <User size={18} className="text-red-600" />
                                            <span className="font-semibold">{selectedInquiry.fullName}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-700">
                                            <Phone size={18} className="text-red-600" />
                                            <span>{selectedInquiry.phoneNumber}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-700">
                                            <Calendar size={18} className="text-red-600" />
                                            <span>{new Date(selectedInquiry.createdAt).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Message</h3>
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-700 italic">
                                        "{selectedInquiry.message}"
                                    </div>
                                </section>
                            </div>

                            <div className="space-y-6">
                                <section>
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Property Context</h3>
                                    {selectedInquiry.property ? (
                                        <div className="border border-slate-100 rounded-2xl overflow-hidden">
                                            <img
                                                src={selectedInquiry.property.images?.[0]}
                                                className="w-full h-32 object-cover"
                                                alt="property"
                                            />
                                            <div className="p-4">
                                                <h4 className="font-bold text-slate-800 text-sm mb-1">{selectedInquiry.property.basicDetails?.title}</h4>
                                                <p className="text-xs text-slate-500 mb-2">{selectedInquiry.property.location?.fullAddress}</p>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-red-600 font-bold">₹ {selectedInquiry.property.pricing?.price?.toLocaleString()}</span>
                                                    <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full text-slate-600 uppercase font-bold">
                                                        {selectedInquiry.property.basicDetails?.listingType}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-slate-400 text-sm italic">Property details not available</div>
                                    )}
                                </section>

                                <section>
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Current Status</h3>
                                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold border ${getStatusStyle(selectedInquiry.status)}`}>
                                        {getStatusIcon(selectedInquiry.status)}
                                        {selectedInquiry.status?.toUpperCase()}
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default Inquiries;
