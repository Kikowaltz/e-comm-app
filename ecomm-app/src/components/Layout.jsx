import { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";
import { BiSolidDashboard } from "react-icons/bi";
import { IoMdSettings } from "react-icons/io";
import { BsBoxSeam } from "react-icons/bs";
import { PiShoppingCartSimpleBold } from "react-icons/pi";

export default function Layout({ children }) {
    const { user, isAdmin } = useAuth();
    const [expand, setExpand] = useState(false);

    return (
        <div className="flex min-h-screen w-full overflow-x-clip bg-gray-50 text-gray-800">
            {/* 1. Sidebar lives here at top root tier level */}
            <Sidebar expand={expand} setExpand={setExpand}>
                <ul className="flex flex-col gap-2 font-semibold text-cyan-700 text-sm md:text-base">
                    {isAdmin && (
                        <li>
                            <Link 
                                to="/admin" 
                                onClick={() => setExpand(false)}
                                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-200 transition-colors duration-200"
                            >
                                <BiSolidDashboard size="1.3rem" />
                                <span>Dashboard</span>
                            </Link>
                        </li>
                    )}
                    {user && (
                        <div className="flex sm:hidden items-center p-2.5 gap-5">
                            <li>
                                <Link 
                                    to="/cart" 
                                    onClick={() => setExpand(false)}
                                    className="flex flex-col items-center text-center group transition duration-200">
                                        <PiShoppingCartSimpleBold size="1.6rem" className="group-hover:scale-105 transition-transform duration-200" />
                                    <span className="text-xs md:text-sm mt-1 group-hover:underline underline-offset-4">Cart</span>
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="/orders/my-orders" 
                                    onClick={() => setExpand(false)}
                                    className="flex flex-col items-center text-center group transition duration-200">
                                        <BsBoxSeam size="1.5rem" className="group-hover:scale-105 transition-transform duration-200" />
                                    <span className="text-xs md:text-sm mt-1 group-hover:underline underline-offset-4">Orders</span>
                                </Link>
                            </li>
                        </div>
                    )}
                    {(user || isAdmin) && (
                    <li>
                        <Link 
                            to="/settings" 
                            onClick={() => setExpand(false)}
                            className="flex items-center gap-3 p-2.5 rounded-xl hover:text-cyan-600 transition-colors duration-200"
                        >
                            <IoMdSettings size=" 1.3rem" />
                            <span>Settings</span>
                        </Link>
                    </li>
                    )}
                    {!user && (
                    <div className="sm:hidden items-center gap-4">
                            <ul className="*:py-1 font-semibold text-cyan-700 text-sm md:text-base
                                *:hover:underline *:underline-offset-4 *:decoration-gray-400">
                                <li><Link to="/login">Login</Link></li>
                                <li><Link to="/register">Register</Link></li>
                            </ul>
                    </div> 
                    )}
                </ul>
                 
            </Sidebar>
            
            

            {/* 2. Main Viewport Stack Layout Area */}
            <div className="flex-1 flex flex-col min-w-0">
                <Navbar expand={expand} setExpand={setExpand} />
                <main className="flex-1 bg-white">
                    {children}
                </main>
            </div>
        </div>
    );
}
