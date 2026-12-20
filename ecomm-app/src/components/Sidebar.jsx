import { FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import { IoClose } from "react-icons/io5";

export default function Sidebar({ children, expand, setExpand }) {
    const { user, logout } = useAuth();

    return (
    
        <aside className={`fixed inset-y-0 right-0 z-50 flex h-screen pointer-events-none`}>
            
            {expand && (
                <div 
                    onClick={() => setExpand(false)} 
                    className="fixed inset-0 bg-black/20 pointer-events-auto sm:hidden"
                />
            )}

            <nav className={`fixed top-0 right-0 h-screen w-60 bg-gray-200 shadow-2xl p-4 transition-transform duration-200 flex flex-col pointer-events-auto ${
                expand ? "translate-x-0" : "translate-x-full" 
            }`}>
                <div className="pb-4 flex justify-between items-center border-b border-gray-300/50">
                    <h1 className="capitalize text-cyan-700 font-semibold sm:hidden">
                       {user && (
                        <>
                            Hi! {user?.name?.trim().split(' ')[0]}
                        </>
                        )}
                    </h1>
                    <button onClick={() => setExpand(false)} className="cursor-pointer focus:outline-none">
                        <IoClose
                            size="1.5rem"
                            className="text-cyan-700 hover:text-cyan-500 transition-colors duration-200"
                        />
                    </button>
                </div>

                <ul className="flex-1 py-4 px-1 overflow-y-auto">
                    {children}
                </ul>

                {user && (
                    <div className="border-t border-gray-300/60 pt-4 pb-2">
                        <button 
                            className="cursor-pointer flex items-center gap-3 w-full pl-2 text-cyan-700 hover:text-red-500 font-bold transition-colors duration-200 focus:outline-none" 
                            onClick={() => {
                                logout();
                                setExpand(false);
                            }}
                        >
                            <FiLogOut size="1.5rem" />
                            <span className="text-sm">Sign Out</span>
                        </button>
                    </div>
                )}
            </nav>
        </aside>
    );
}
