import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../Component/AdminLayout";
import Baseurl from "../../Baseurl";
import { Mail, Phone, User, Calendar, MessageSquare, X } from "lucide-react";

const ContactUs = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedContact, setSelectedContact] = useState(null);

    const token = localStorage.getItem("adminToken");

    // ✅ GET Contact Us Submissions
    const getContacts = async () => {
        try {
            setLoading(true);
            setError("");
            const res = await axios.get(`${Baseurl}/api/contact/admin`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setContacts(res.data || []);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch contact submissions");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getContacts();
    }, []);

    return (
        <AdminLayout>
            <div className="flex flex-col gap-6">
                {/* Page Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Contact Us</h2>
                        <p className="text-slate-500 text-sm">View messages submitted through the contact form.</p>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 text-sm font-medium text-slate-600">
                        Total: {contacts.length}
                    </div>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
                        <p className="text-gray-500 font-medium">Fetching contact messages...</p>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-center">
                        {error}
                        <button onClick={getContacts} className="block mx-auto mt-2 underline font-bold">Try Again</button>
                    </div>
                )}

                {/* Contact Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {!loading &&
                        contacts.map((contact) => (
                            <div
                                key={contact._id}
                                className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col group"
                            >
                                {/* Contact Header */}
                                <div className="p-5 border-b border-gray-50 bg-slate-50/50">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold">
                                                {contact.name?.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-800">{contact.name} {contact.surname}</h3>
                                                <p className="text-xs text-slate-500 flex items-center gap-1">
                                                    <Calendar size={12} /> {new Date(contact.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <a href={`tel:${contact.phone}`} className="text-sm text-slate-600 flex items-center gap-2 hover:text-red-600 transition w-fit">
                                            <Phone size={14} /> {contact.phone}
                                        </a>
                                        <a href={`mailto:${contact.email}`} className="text-sm text-slate-600 flex items-center gap-2 hover:text-red-600 transition w-fit">
                                            <Mail size={14} /> {contact.email}
                                        </a>
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="p-5 flex-1">
                                    <div className="flex gap-2">
                                        <MessageSquare size={16} className="text-slate-400 mt-1 flex-shrink-0" />
                                        <p className="text-sm text-slate-700 italic line-clamp-3">"{contact.comments}"</p>
                                    </div>
                                </div>

                                {/* View Details */}
                                <div className="p-5 pt-0 mt-auto">
                                    <div className="pt-4 border-t border-gray-50">
                                        <button
                                            onClick={() => setSelectedContact(contact)}
                                            className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold py-2.5 px-3 rounded-lg transition flex items-center justify-center gap-2"
                                        >
                                            <User size={14} /> View Full Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>

                {/* No Data */}
                {!loading && contacts.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-4">
                            <Mail size={32} />
                        </div>
                        <p className="text-slate-500 font-medium text-lg">No contact messages found</p>
                        <p className="text-slate-400 text-sm">New messages will appear here as they come in.</p>
                    </div>
                )}
            </div>

            {/* Modal for Details */}
            {selectedContact && (
                <div className="fixed inset-0 bg-[#00000082] backdrop-blur-[10px] flex items-center justify-center z-50 px-4">
                    <div className="bg-white w-full max-w-lg rounded-2xl p-8 overflow-y-auto max-h-[90vh] shadow-2xl relative">
                        <button
                            onClick={() => setSelectedContact(null)}
                            className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition"
                        >
                            <X size={20} />
                        </button>

                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">Contact Details</h2>
                            <div className="h-1 w-20 bg-red-600 rounded-full"></div>
                        </div>

                        <div className="space-y-6">
                            {/* Person Info */}
                            <section>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Contact Information</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-slate-700">
                                        <User size={18} className="text-red-600" />
                                        <span className="font-semibold">{selectedContact.name} {selectedContact.surname}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-700">
                                        <Phone size={18} className="text-red-600" />
                                        <a href={`tel:${selectedContact.phone}`} className="hover:text-red-600 transition">{selectedContact.phone}</a>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-700">
                                        <Mail size={18} className="text-red-600" />
                                        <a href={`mailto:${selectedContact.email}`} className="hover:text-red-600 transition">{selectedContact.email}</a>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-700">
                                        <Calendar size={18} className="text-red-600" />
                                        <span>{new Date(selectedContact.createdAt).toLocaleString()}</span>
                                    </div>
                                </div>
                            </section>

                            {/* Message */}
                            <section>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Message</h3>
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-700 italic">
                                    "{selectedContact.comments}"
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default ContactUs;
