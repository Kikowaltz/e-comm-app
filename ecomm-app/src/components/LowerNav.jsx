import { BiCategory } from "react-icons/bi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const Menu = [
    { id: 1, name: "New & Featured", link: "/products?filter=new" }, // %26 handles the '&' safely
    { id: 2, name: "Men", link: "/products?collectionType=Men" },
    { id: 3, name: "Women", link: "/products?collectionType=Women" },
    { id: 4, name: "Kids", link: "/products?collectionType=Kids" },
    { id: 5, name: "Electronics", link: "/products?collectionType=Electronics" }
];

export default function LowerNav() {
    const [dropDown, setDropDown] = useState(false);
    const dropDownRef = useRef(null);

    const location = useLocation();
    const isCartPage = location.pathname === '/cart';
    const isOrderPage = location.pathname === '/orders/my-orders';


    return (
        <>
            {/* Secondary Catalog & Category Category Row */}
            {!(isCartPage || isOrderPage) && (
            <div className="flex flex-col items-center sticky top-0 z-40 bg-white mb-5 py-2">
                    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 font-medium z-40">
                        
                        {/* Popover Dropdown Controller Hook (Top on mobile, left on desktop) */}
                        <div ref={dropDownRef} className="relative inline-block">
                            <button 
                                className={`cursor-pointer px-3 py-1.5 flex items-center gap-1.5 border rounded-3xl text-xs font-semibold transition-all duration-200 outline-none
                                    ${dropDown 
                                        ? "text-white bg-cyan-700 border-cyan-700 shadow-sm" 
                                        : "text-cyan-700 bg-white border-gray-200 hover:border-cyan-600 hover:text-cyan-600"
                                    }`} 
                                onClick={() => setDropDown(!dropDown)}
                            >
                                <BiCategory size="1.1rem"/>
                                <span>All Categories</span> 
                                <RiArrowDropDownLine size="1.3rem" className={`transition-transform duration-200 ${dropDown ? "rotate-180" : ""}`} />
                            </button>
                            {dropDown && (
                            <div className="absolute left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 mt-2 bg-white w-[90vw] max-w-[500px] shadow-xl rounded-lg border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 text-gray-700">
                                    {/* Apparel Section Column */}
                                    <div>
                                        <h1 className="font-bold text-gray-900 border-b border-gray-100 pb-2 mb-2 text-sm">Apparel & Fashion</h1>
                                        <ul className="space-y-1.5 text-xs text-gray-600 *:cursor-pointer *:hover:text-cyan-600 *:transition-colors">
                                            <li><Link to="/products?category=Men's Apparel" onClick={() => setDropDown(false)}>Men's Apparel</Link></li>
                                            <li><Link to="/products?category=Women's Apparel" onClick={() => setDropDown(false)}>Women's Apparel</Link></li>
                                            <li><Link to="/products?category=Shoes %26 Footwear" onClick={() => setDropDown(false)}>Shoes & Footwear</Link></li>
                                            <li><Link to="/products?category=Bags %26 Luggage" onClick={() => setDropDown(false)}>Bags & Luggage</Link></li>
                                        </ul>
                                    </div>
                                    {/* Electronics Section Column */}
                                    <div>
                                        <h1 className="font-bold text-gray-900 border-b border-gray-100 pb-2 mb-2 text-sm">Electronics & Gadgets</h1>
                                        <ul className="space-y-1.5 text-xs text-gray-600 *:cursor-pointer *:hover:text-cyan-600 *:transition-colors">
                                            <li><Link to="/products?category=Phones %26 Tablets" onClick={() => setDropDown(false)}>Phones & Tablets</Link></li>
                                            <li><Link to="/products?category=Audio %26 Headphones" onClick={() => setDropDown(false)}>Audio & Headphones</Link></li>
                                            <li><Link to="/products?category=Smartwatches %26 Wearables" onClick={() => setDropDown(false)}>Smartwatches & Wearables</Link></li>
                                            <li><Link to="/products?category=Power %26 Chargers" onClick={() => setDropDown(false)}>Power & Chargers</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}
                        </div>

                        {/* Standard Links Menu List (Below on mobile, inline on desktop) */}
                        <ul className="flex flex-wrap justify-center items-center gap-1 md:gap-4">
                            {Menu.map((data) => (
                                <li key={data.id}>
                                    <Link 
                                        to={data.link} 
                                        className="flex items-center px-2.5 md:px-3 py-1.5 text-cyan-600 rounded-md transition duration-150 hover:bg-gray-100 text-xs md:text-sm font-semibold whitespace-nowrap"
                                    >
                                        {data.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                    </div>
                </div>
            )}
            <Outlet/>
        </>
    );
}