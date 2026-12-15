// AdminSidebar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { BsHouseDoor, BsBoxSeam, BsBoxArrowUpRight } from "react-icons/bs";
import { TfiReceipt } from "react-icons/tfi";
import { VscSignOut } from "react-icons/vsc";
import { HiMenuAlt2, HiX } from "react-icons/hi";
import { useAuth } from "../context/AuthContext";

export default function AdminSidebar() {
    const { user, logout, isAdmin } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);
    const closeSidebar = () => setIsOpen(false);

    return (
        <>
            {/* Mobile Toggle Button (Visible only on small screens) */}
            <div className="md:hidden bg-cyan-800 text-white p-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
                <h2 className="font-bold text-xl">Admin</h2>
                <button onClick={toggleSidebar} className="text-2xl focus:outline-none cursor-pointer">
                    {isOpen ? <HiX /> : <HiMenuAlt2 />}
                </button>
            </div>

            {/* Backdrop for Mobile Drawer */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity" 
                    onClick={closeSidebar}
                />
            )}

            {/* Sidebar Container */}
            <aside className={`
                fixed top-0 bottom-0 left-0 z-50 w-64 bg-cyan-800 text-white p-4 flex flex-col justify-between transform transition-transform duration-300 ease-in-out
                md:translate-x-0 md:static md:h-screen md:shrink-0
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
            `}>
                <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-2 px-1 pt-2 md:pt-0">
                        <h2 className="font-bold text-xl">Admin</h2>
                        <button onClick={closeSidebar} className="md:hidden text-2xl text-white cursor-pointer">
                            <HiX />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-2 mt-4">
                        <Link 
                            className="flex items-center gap-3 px-2 py-2 rounded focus:bg-cyan-700 hover:bg-cyan-700 transition" 
                            to="/admin"
                            onClick={closeSidebar}
                        >
                            <BsHouseDoor size="1.5rem" className="shrink-0" />
                            <span>Overview</span>
                        </Link>
                        <Link 
                            className="flex items-center gap-3 px-2 py-2 rounded focus:bg-cyan-700 hover:bg-cyan-700 transition" 
                            to="/admin/products"
                            onClick={closeSidebar}
                        >
                            <BsBoxSeam size="1.5rem" className="shrink-0" />
                            <span>Products</span>
                        </Link>
                        <Link 
                            className="flex items-center gap-3 px-2 py-2 rounded focus:bg-cyan-700 hover:bg-cyan-700 transition" 
                            to="/admin/orders"
                            onClick={closeSidebar}
                        >
                            <TfiReceipt size="1.5rem" className="shrink-0" />
                            <span>Orders</span>
                        </Link>
                    </nav>
                </div>
               
                {/* Bottom Section (Signout & View Store) */}
                <div className="border-t border-white flex flex-col pt-4 gap-2 mb-2">
                    <div className="rounded hover:bg-cyan-700 transition w-full">
                        <button 
                            className="w-full cursor-pointer flex items-center gap-3 px-2 py-2 text-left" 
                            onClick={() => {
                                logout();
                                closeSidebar();
                            }}
                        >
                            <VscSignOut size="1.7rem" className="shrink-0"/>
                            <span>Signout</span>
                        </button>
                    </div>
                    <a 
                        className="flex items-center gap-3 px-2 py-2 rounded-lg text-teal-200 hover:text-white hover:bg-[#004d40] transition-all duration-200" 
                        href="/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={closeSidebar}
                    >
                        <BsBoxArrowUpRight size="1.5rem" className="shrink-0" />
                        <span className="text-base font-medium">View Store</span>
                    </a>
                </div>
            </aside>
        </>
    );
}