import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import logoImage from "../images/nav-logo.png";
import { IoMdSearch } from "react-icons/io";
import { BiUser } from "react-icons/bi";
import { useRef, useEffect, useState } from "react";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { BsBoxSeam } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { useSearchParams } from "react-router-dom";
import { useNavigate, useLocation} from "react-router-dom";



const Navbar = ({ expand, setExpand }) => {
    const { user, logout, isAdmin } = useAuth();
    const [dropDown, setDropDown] = useState(false);
    const dropDownRef = useRef(null);

    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Gets current keyword from URL bar (defaults to empty string if missing)
    const searchKeyword = searchParams.get("search") || '';


    useEffect(() => {
        function handleClickOutside(event) {
            if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
                setDropDown(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearchChange = (e) => {
    const value = e.target.value;

    // Not on the catalog page: push ONE history entry and remember we came from elsewhere
        if (location.pathname !== "/products") {
            if (value) {
                navigate(`/products?search=${encodeURIComponent(value)}`, {
                    state: { fromSearch: true },
                });
            }
            return;
        }

        // Already on /products: typing replaces the current entry (no history pile-up)
        if (value) {
            setSearchParams({ search: value }, { replace: true, state: location.state });
            return;
        }

        // Search cleared
        if (location.state?.fromSearch) {
            navigate(-1); // back to the page the user came from
        } else {
            setSearchParams({}, { replace: true }); // landed on /products directly, stay here
        }
    };

    return (
        <nav className="relative bg-white shadow-sm">
            {/* Top Main Navigation Row */}
            <div className="flex items-center justify-between max-w-7xl mx-auto p-4 gap-4">
                
                {/* Brand Logo Section */}
                <div className="flex items-center shrink-0">
                    <Link to="/" className="flex items-center font-bold text-cyan-700 transition duration-200">
                        <img src={logoImage} alt="Brand Logo" className="md:h-12 h-10 w-auto object-contain" />
                        <h1 className="whitespace-nowrap md:text-lg text-base font-bold ml-2">E-SHOP</h1>
                    </Link>
                </div>

                {/* Centralized Search Bar Container */}
                <div className="flex-1 max-w-2xl relative flex items-center">
                    <input
                        className="w-full bg-gray-100 rounded-3xl py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600 hover:ring-2 hover:ring-gray-300 transition duration-200"
                        type="text"
                        placeholder="Search items..."
                        value={searchKeyword}       // ✅ Stays in sync with the browser address bar string
                        onChange={handleSearchChange} // ✅ Fires and pushes updates instantly on every letter pressed
                    />
                    <div className="absolute right-3 flex items-center gap-2">
                        {/* Clear "X" Button - Only visible when text exists */}
                        {searchKeyword && (
                            <button
                                type="button"
                                onClick={() => handleSearchChange({ target: { value: '' } })} // Forces clear event target payload
                                className="text-gray-400 hover:text-gray-600 text-sm font-medium transition cursor-pointer px-1"
                                title="Clear search"
                            >
                                <IoClose size="1.5rem" />
                            </button>
                        )}
                        
                        {/* Search Lens Icon */}
                        <IoMdSearch size="1.3rem" className="text-cyan-600 pointer-events-none" />
                    </div>
                </div>

                {/* User Operations Control Interface */}
                <div className="flex items-center gap-4 shrink-0">
                    {/* Responsive Mobile Avatar Drawer Trigger Toggle */}
                   
                        <div className="block sm:hidden">
                            <button onClick={() => setExpand(!expand)} className="cursor-pointer focus:outline-none">
                                <BiUser size="2rem" className="text-cyan-700 hover:bg-gray-100 p-1 rounded-full transition-colors duration-200"/>
                            </button>
                        </div>
                

                    {user && !isAdmin ? (
                        /* Authenticated Standard Customer Navigation links */
                       <div className="hidden sm:block">
                          <ul className="flex items-center font-semibold text-cyan-700 gap-4">
                            {/* Cart and Orders Links Group */}
                            <div className="flex items-center border-r-2 border-gray-300 pr-4 gap-5">
                              <li>
                                <Link to="/cart" className="flex flex-col items-center text-center group transition duration-200">
                                  <PiShoppingCartSimpleBold size="1.6rem" className="group-hover:scale-105 transition-transform duration-200" />
                                  <span className="text-xs md:text-sm mt-1 group-hover:underline underline-offset-4">Cart</span>
                                </Link>
                              </li>
                              <li>
                                <Link to="/orders/my-orders" className="flex flex-col items-center text-center group transition duration-200">
                                  <BsBoxSeam size="1.5rem" className="group-hover:scale-105 transition-transform duration-200" />
                                  <span className="text-xs md:text-sm mt-1 group-hover:underline underline-offset-4">Orders</span>
                                </Link>
                              </li>
                            </div>
                            
                            {/* Profile Trigger Button */}
                            <li className="">
                              <button onClick={() => setExpand(!expand)} className="cursor-pointer flex flex-col justify-center items-center
                              focus:outline-none  p-2">
                                <BiUser size="1.8rem" className="text-cyan-700 hover:scale-105 transition-transform duration-200 " />
                                <h1 className="capitalize text-xs md:text-sm hover:underline underline-offset-4">Hi! {user?.name?.trim().split(' ')[0]}</h1>
                              </button>
                            </li>
                          </ul>
                        </div>
                    ) : (
                        /* Public Guests & Elevated Administrative Option controls */
                        <div className="hidden sm:flex items-center gap-4">
                            {isAdmin && (
                                <Link 
                                    to="/admin" 
                                    className="text-xs font-semibold text-cyan-700 bg-cyan-50 hover:bg-cyan-100 px-3 py-1.5 rounded-3xl border border-cyan-200 transition duration-200"
                                >
                                    Back to Dashboard
                                </Link>
                            )}
                            <ul className="flex items-center gap-4 font-semibold text-cyan-700 text-sm md:text-base
                                *:hover:underline *:underline-offset-4 *:decoration-gray-400">
                                <li><Link to="/login">Login</Link></li>
                                <li><Link to="/register">Register</Link></li>
                            </ul>
                        </div> 
                    )}
                </div>
            </div>
        </nav>
    );
}
export default Navbar;