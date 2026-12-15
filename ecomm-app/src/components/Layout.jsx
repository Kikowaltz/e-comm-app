import { useState } from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";
import { BiSolidDashboard } from "react-icons/bi";
import { IoMdSettings } from "react-icons/io";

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
                    <li>
                        <Link 
                            to="/settings" 
                            onClick={() => setExpand(false)}
                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-200 transition-colors duration-200"
                        >
                            <IoMdSettings size="1.3rem" />
                            <span>Settings</span>
                        </Link>
                    </li>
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
