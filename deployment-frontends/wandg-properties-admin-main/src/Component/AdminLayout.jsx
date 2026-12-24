import React, { useState } from "react";
import { Menu, X, Home, Clock, LogOut, User, ChevronDown, MessageSquare } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const AdminLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        {
            name: "All Properties",
            path: "/admin/all-properties",
            icon: <Home size={20} />,
        },
        {
            name: "Pending Properties",
            path: "/admin/pending-properties",
            icon: <Clock size={20} />,
        },
        {
            name: "Inquiries",
            path: "/admin/inquiry",
            icon: <MessageSquare size={20} />,
        },
        {
            name: "Contact Us",
            path: "/admin/contact-us",
            icon: <MessageSquare size={20} />,
        },
    ];

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        navigate("/admin");
    };

    return (
        <div className="flex h-screen bg-white">

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed md:static top-0 left-0 h-full w-72 bg-black shadow-2xl z-50 transform transition-transform duration-300 flex flex-col
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
            >
                {/* Header */}
                <div className="p-6 border-b border-slate-700">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">W</span>
                            </div>
                            <div>
                                <h2 className="text-white font-bold text-lg leading-tight">WandG</h2>
                                <p className="text-slate-400 text-xs font-medium">Admin Portal</p>
                            </div>
                        </div>
                        <button
                            className="md:hidden text-slate-300 hover:text-white transition"
                            onClick={() => setSidebarOpen(false)}
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>

                {/* User Profile Section */}
                {/* <div className="p-4 border-b border-slate-700">
                    <div className="bg-slate-700 rounded-lg p-3">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <User size={24} className="text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-white font-semibold text-sm truncate">Admin User</p>
                                <p className="text-slate-400 text-xs truncate">admin@wandg.com</p>
                            </div>
                        </div>
                    </div>
                </div> */}

                {/* Menu */}
                <div className="flex-1 p-4">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 px-2">Menu</p>
                    <div className="space-y-2">
                        {menuItems.map((item, index) => {
                            const isActive = location.pathname === item.path;

                            return (
                                <Link
                                    key={index}
                                    to={item.path}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition duration-200 group
                    ${isActive
                                            ? "bg-red-600 text-white shadow-lg"
                                            : "text-slate-300 hover:bg-slate-700 hover:text-white"
                                        }`}
                                >
                                    <span className={`transition ${isActive ? "scale-110" : "group-hover:scale-110"}`}>
                                        {item.icon}
                                    </span>
                                    <span className="font-medium text-sm">{item.name}</span>
                                    {isActive && (
                                        <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Logout Button */}
                <div className="p-4 border-t border-slate-700">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition duration-200 shadow-md hover:shadow-lg"
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-screen bg-white">

                {/* Top Navbar */}
                <div className="bg-white shadow-sm border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition text-slate-700"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu size={24} />
                        </button>

                        <h1 className="font-bold text-xl text-slate-900">Admin Panel</h1>
                    </div>

                    {/* Mobile User Menu */}
                    <div className="md:hidden relative">
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition"
                        >
                            <User size={24} className="text-slate-700" />
                        </button>
                        {showUserMenu && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                                <button
                                    onClick={handleLogout}
                                    className="w-full px-4 py-2 text-left flex items-center gap-2 text-red-600 hover:bg-red-50 transition"
                                >
                                    <LogOut size={18} />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Page Content */}
                <div className="flex-1 p-4 md:p-6 overflow-auto bg-white">{children}</div>
            </div>
        </div>
    );
};

export default AdminLayout;