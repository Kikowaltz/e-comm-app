import { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const titles = [
        {
            id: 1,
            title: "SHOP",
            links: [
                { label: "New & Featured", path: "/products?filter=featured" },
                { label: "Men", path: "/products/men" },
                { label: "Women", path: "/products/women" },
                { label: "Kids", path: "/products/kids" },
                { label: "Electronics", path: "/products/electronics" },
            ],
        },
        {
            id: 2,
            title: "HELP",
            links: [
                { label: "Order Status", path: "/orders" },
                { label: "Shipping & Delivery", path: "/shipping" },
                { label: "Returns", path: "/returns" },
                { label: "Contact Us", path: "/contact" },
            ],
        },
        {
            id: 3,
            title: "ABOUT E-SHOP",
            links: [
                { label: "Our Mission", path: "/about" },
                { label: "Careers", path: "/careers" },
                { label: "News & Updates", path: "/news" },
                { label: "Sustainability", path: "/sustainability" },
            ],
        },
    ];

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };

    return (
        <footer className="bg-gray-100 mt-7">
        {/* Top Main Grid */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
                {/* Column 1: Brand Info (3 cols) */}
                <div className="lg:col-span-3 space-y-4">
                    <Link to="/" className="text-2xl text-cyan-700 font-extrabold tracking-tight block">
                        E-SHOP.
                    </Link>
                    <p className="text-sm text-cyan-700 leading-relaxed max-w-xs">
                        Everyday essentials, athletic style, and next-gen tech.
                    </p>
                </div>

                {/* Columns 2-4: Navigation Links (6 cols total) */}
                <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
                    {titles.map((item) => (
                        <div key={item.id}>
                            <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-700 mb-4">
                                {item.title}
                            </h2>
                            <ul className="space-y-2.5">
                                {item.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            to={link.path}
                                            className="text-sm text-cyan-600 hover:text-cyan-900 transition"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Column 5: Newsletter (3 cols) */}
                <div className="lg:col-span-3 space-y-3">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                        STAY UPDATED
                    </h2>
                    <p className="text-sm text-cyan-700 leading-relaxed">
                        Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
                    </p>

                    <form
                        onSubmit={handleSubscribe}
                        className="flex items-center bg-white border border-gray-300 rounded-full p-1 mt-2 focus:border-gray-700 focus-outline focus:outline-gray-700"
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="bg-transparent text-sm placeholder-slate-400 px-3.5 py-1.5 w-full focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="bg-cyan-600 text-white hover:bg-cyan-700 text-xs font-bold px-4 py-2 rounded-full transition shrink-0 cursor-pointer"
                        >
                            Subscribe
                        </button>
                    </form>

                    {subscribed && (
                        <p className="text-xs text-cyan-300 pt-1">
                            Thanks for subscribing!
                        </p>
                    )}
                </div>
            </div>

            {/* Bottom Legal & Location Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                    <div className="flex items-center gap-1.5 text-gray-500 font-medium">
                        <span>📍</span>
                        <span>Philippines</span>
                    </div>

                <p className="text-gray-500">© {new Date().getFullYear()} E-SHOP, Inc. All Rights Reserved</p>

                    <div className="flex flex-wrap items-center gap-4 text-gray-500">
                        <Link to="/guides" className="hover:text-gray-900 transition">
                            Guides
                        </Link>
                        <Link to="/terms-of-sale" className="hover:text-gray-900 transition">
                            Terms of Sale
                        </Link>
                        <Link to="/terms-of-use" className="hover:text-gray-900 transition">
                            Terms of Use
                        </Link>
                        <Link to="/privacy" className="hover:text-gray-900 transition">
                            Privacy Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
