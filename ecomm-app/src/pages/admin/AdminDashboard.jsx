import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios.js";
import SummaryCard from './SummaryCard.jsx';

// Adjust these two endpoints if yours differ.
const PRODUCTS_ENDPOINT = "/products/get";
const ORDERS_ENDPOINT = "/orders/all";

const LOW_STOCK_THRESHOLD = 3;

export default function AdminDashboard() {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, ordersRes] = await Promise.all([
                    api.get(PRODUCTS_ENDPOINT),
                    api.get(ORDERS_ENDPOINT),
                ]);
                setProducts(productsRes.data);
                setOrders(ordersRes.data);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <p className="text-gray-500">Loading dashboard...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    const validStatuses = ["pending", "paid", "shipped", "delivered"];
    const totalOrders = orders.filter((o) => validStatuses.includes(o.status)).length;

    const pendingOrders = orders.filter((o) => o.status === "pending").length;
    const PaidOrders = orders.filter((o) => o.status === "paid").length;
    const ShippedOrders = orders.filter((o) => o.status === "shipped").length;
    const DeliveredOrders = orders.filter((o) => o.status === "delivered").length;
    const CancelledOrders = orders.filter((o) => o.status === "cancelled").length;
    const totalRevenue = orders
        .filter((o) => o.isPaid)
        .reduce((sum, o) => sum + o.totalPrice, 0);

    const lowStockProducts = products.filter((p) =>
        (p.sizes?.reduce((sum, s) => sum + s.stock, 0) || 0) <= LOW_STOCK_THRESHOLD
    );

    const recentOrders = [...orders]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-2xl font-bold text-gray-800">Overview</h1>

            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <SummaryCard 
                    label="Total Orders" 
                    value={totalOrders} 
                    to="/admin/orders"
                />
                <SummaryCard 
                    label="Pending Orders" 
                    value={pendingOrders} 
                    alert={pendingOrders > 0}
                    to="/admin/orders?status=pending"
                />
                <SummaryCard 
                    label="Paid Orders" 
                    value={PaidOrders} 
                    alert={PaidOrders > 0}
                    to="/admin/orders?status=paid"
                />
                <SummaryCard 
                    label="Shipped Orders" 
                    value={ShippedOrders} 
                    to="/admin/orders?status=shipped"
                />
                <SummaryCard 
                    label="Delivered Orders" 
                    value={DeliveredOrders} 
                    to="/admin/orders?status=delivered"
                />
                <SummaryCard 
                    label="Cancelled Orders" 
                    value={CancelledOrders} 
                    alert={CancelledOrders > 0}
                    to="/admin/orders?status=cancelled"
                />
                <SummaryCard
                    label="Low Stock Items"
                    value={lowStockProducts.length}
                    alert={lowStockProducts.length > 0}
                />
                 <SummaryCard
                    label="Revenue"
                    value={`₱${totalRevenue.toLocaleString()}`}
                />
            </div>

            {/* Recent orders */}
            <div>
                <h2 className="text-lg font-semibold text-gray-700 mb-3">
                    Recent Orders
                </h2>
                {recentOrders.length === 0 ? (
                    <p className="text-gray-500">No orders yet.</p>
                ) : (
                    <div className="overflow-x-auto border rounded-lg">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-100 text-gray-600">
                                <tr>
                                    <th className="p-3">Order ID</th>
                                    <th className="p-3">Customer</th>
                                    <th className="p-3">Item</th>
                                    <th className="p-3">Total</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order) => (
                                    <tr key={order._id} className="border-t">
                                        <td className="p-3 font-mono text-xs">
                                            {order._id.slice(-8)}
                                        </td>
                                        <td className="p-3">
                                            {order.user?.name || order.user?.email || "—"}
                                        </td>
                                        {order.items.map((item, index) => (
                                        <td key={index} className="p-3">
                                            {item.name}
                                        </td>
                                        ))}
                                        <td className="p-3">
                                            ₱{order.totalPrice.toLocaleString()}
                                        </td>
                                        <td className="p-3 capitalize">{order.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <Link
                    to="/admin/orders"
                    className="text-cyan-700 hover:text-cyan-500 text-sm mt-3 inline-block"
                >
                    View all orders →
                </Link>
            </div>

            {/* Low stock warning list */}
            {lowStockProducts.length > 0 && (
                <div>
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">
                        Low Stock
                    </h2>
                    <ul className="border rounded-lg divide-y">
                        {lowStockProducts.map((p) => (
                            <li
                                key={p._id}
                                className="p-3 flex justify-between text-sm"
                            >
                                <span>{p.name}</span>
                                <span className="text-red-500">
                                    {p.sizes
                                        .map((s) => `${s.size}: ${s.stock}`)
                                        .join(", ")}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}