import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext.jsx";

const AdminOrders = () => {
    const [order, setOrder] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user, isAdmin } = useAuth();

    const [searchParams, setSearchParams] = useSearchParams();
    const statusFilter = searchParams.get("status") || "";
    const searchKeyword = searchParams.get("search") || "";
    const sortBy = searchParams.get("sort") || "";

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError(null);
            
            /* 
              🔴 FIXED: Removed the stray backslash escape literal '\' character.
              Now JavaScript passes the dynamic parameter string cleanly down the pipeline.
            */
            const { data } = await api.get(`/orders/all${statusFilter ? `?status=${statusFilter}` : ''}`);
            setOrder(data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to load Orders');
        } finally {
            setLoading(false);
        }
    };

    // 💡 UPDATED: Added statusFilter to the dependency array so it refetches from the backend automatically on change
    useEffect(() => {
        fetchOrders();
    }, [statusFilter]);

    const updateStatus = async (orderId, newStatus) => {
        try {
            await api.patch(`/orders/${orderId}/status`, { status: newStatus });
            fetchOrders(); // Refetches latest state records upon update completion
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update status');
        }
    };

    const handleSortChange = (e) => {
    const value = e.target.value;
    const nextParams = new URLSearchParams(searchParams);
        if (value) {
            nextParams.set("sort", value);
        } else {
            nextParams.delete("sort");
        }
        setSearchParams(nextParams);
    };

    const filteredOrders = order.filter((item) => {
    const keyword = searchKeyword.toLowerCase().trim();
    const matchesStatus = !statusFilter || item.status === statusFilter;

    // Extracts only the last 8 characters of the Order ID
    const lastEightId = item._id.slice(-8).toLowerCase();

    const orderProducts = item.items || item.orderItems || [];
    const matchesProduct = orderProducts.some((prod) =>
        (prod.name || prod.product?.name || "").toLowerCase().includes(keyword)
    );

    const matchesSearch =
        !keyword ||
        lastEightId.includes(keyword) || // 👈 Matches anywhere inside the last 8 characters
        item.user?.name?.toLowerCase().includes(keyword) ||
        item.user?.email?.toLowerCase().includes(keyword) ||
        matchesProduct;

    return matchesStatus && matchesSearch;
});


    const sortedOrders = [...filteredOrders].sort((a, b) => {
        if (sortBy === "product") {
            const prodA = (a.items?.[0]?.name || a.items?.[0]?.product?.name || a.orderItems?.[0]?.name || "").toLowerCase();
            const prodB = (b.items?.[0]?.name || b.items?.[0]?.product?.name || b.orderItems?.[0]?.name || "").toLowerCase();
            return prodA.localeCompare(prodB);
        }
        if (sortBy === "name") {
            const nameA = a.user?.name || a.userId?.name || a.shippingAddress?.fullName || a.shippingAddress?.name || a.customerName || "";
            const nameB = b.user?.name || b.userId?.name || b.shippingAddress?.fullName || b.shippingAddress?.name || b.customerName || "";
            return nameA.localeCompare(nameB, undefined, { sensitivity: "base" });
        }
        if (sortBy === "id") {
            return a._id.localeCompare(b._id);
        }
        if (sortBy === "oldest") {
            return new Date(a.createdAt) - new Date(b.createdAt); // Oldest first
        }
        if (sortBy === "newest") {
            return new Date(b.createdAt) - new Date(a.createdAt); // Newest first
        }
        return 0;
    });

    const handleFilterChange = (e) => {
    const value = e.target.value;
    const nextParams = new URLSearchParams(searchParams);
        if (value) {
            nextParams.set("status", value);
        } else {
            nextParams.delete("status");
        }
        setSearchParams(nextParams);
    };

    const handleSearchChange = (e) => {
    const value = e.target.value;
    const nextParams = new URLSearchParams(searchParams);
        if (value) {
            nextParams.set("search", value);
        } else {
            nextParams.delete("search");
        }
        setSearchParams(nextParams, { replace: true });
    };

    if (loading) return <p className="text-center p-10 font-semibold text-cyan-700">Loading orders...</p>;
    if (error) return <p className="text-center p-10 text-red-600 font-bold">{error} <button onClick={fetchOrders} className="ml-2 underline text-cyan-600 cursor-pointer">Retry</button></p>;
    
    // Frontend safety net: Keeps your UI working perfectly whether your server controller filters or dumps the whole array
    
    const statusMessages = {
        pending: 'No pending orders found.',
        paid: 'No paid orders found.',
        shipped: 'No shipped orders found.',
        delivered: 'No delivered orders found.',
        cancelled: 'No cancelled orders found.'
    };

    return (
        <div className="relative max-w-6xl mx-auto p-6 bg-white min-h-screen">
            {/* Header Controls Interface */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b pb-4 mb-6">
                <h1 className="text-sm sm:text-lg font-bold text-gray-800 capitalize pl-1">
                    {statusFilter ? `${statusFilter} orders` : 'All Orders'} ({filteredOrders.length})
                </h1>
                <div className="flex lg:items-center flex-col lg:flex-row gap-2 pt-2">
                    <div className="*:my-1 text-xs sm:text-base font-semibold">
                        <input type="text" 
                            name="search"
                            placeholder="Search Order"
                            value={searchKeyword || ''}
                            onChange={handleSearchChange}
                            className="px-2 py-1 mr-2 bg-gray-100 rounded-full  focus:outline-none focus:ring-2 
                            hover:border-none focus:ring-gray-300 hover:ring-2 hover:ring-gray-300 transition duration-200"
                        />
                        <select 
                            name="" id="" 
                            value={sortBy}
                            onChange={handleSortChange}
                            className="px-2 py-1 text-gray-500 bg-gray-100 rounded-full 
                                focus:outline-none focus:ring-2 hover:border-none focus:ring-gray-300 
                                hover:ring-2 hover:ring-gray-300 transition duration-200">
                            <option value="" disabled>Sort By</option>
                            <option value="product">Product Name</option>
                            <option value="name">Customer Name</option>
                            <option value="id">Order ID</option>
                            <option value="oldest">Date (Oldest First)</option>
                            <option value="newest">Date (Newest First)</option>
                        </select>
                    </div>
                    <select 
                        value={statusFilter}
                        onChange={handleFilterChange}
                        className="border border-gray-300 bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold 
                        rounded-lg px-3 py-2 focus:outline-cyan-600 cursor-pointer shadow-sm"
                    >
                        <option value="">All Orders</option>
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </div>

            {/* Orders Feed Stream */}
            <div className="space-y-4">
                {filteredOrders.length === 0 ? (
                    <p className="text-gray-500 text-center py-12 italic bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        {statusMessages[statusFilter] || 'No orders found.'}
                    </p>
                ) : (
                    sortedOrders.map((order) => (
                        <div key={order._id} className="border border-gray-200 bg-white shadow-sm rounded-xl p-5 hover:shadow-md transition duration-200">
                            <div className="flex flex-wrap justify-between items-start gap-2 border-b pb-3 mb-4">
                                <div>
                                    <p className="text-xs text-gray-400 font-mono">
                                        Order ID: {order._id.slice(0, -8)}
                                        <span className="font-bold text-gray-700">{order._id.slice(-8)}</span>
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <label className="text-xs font-bold text-gray-500">Status:</label>
                                    <select
                                        value={order.status}
                                        onChange={(e) => updateStatus(order._id, e.target.value)}
                                        className="text-xs font-bold border border-gray-300 rounded-md px-2 py-1 bg-gray-50 text-gray-700 focus:outline-cyan-600 cursor-pointer"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="paid">Paid</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>
                            </div>

                            {/* Inner Cart Items Layout mapping */}
                            <div className="space-y-2 mb-4">
                                {order.items?.map((item, index) => (
                                    <div key={`${item.product}-${item.size}-${index}`} className="flex justify-between items-center bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                                        <div>
                                            <h2 className="font-bold text-gray-800 text-sm">{item.name}</h2>
                                            <p className="text-xs text-gray-400 font-medium">Size: <span className="uppercase text-gray-600">{item.size}</span></p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Customer Profile & Address Details Meta Context Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 bg-gray-50/30 p-3 rounded-lg border border-gray-100">
                                <div className="space-y-1">
                                    <p><span className="font-semibold text-gray-800">Customer:</span> {order.user?.name} ({order.user?.email})</p>
                                    <p><span className="font-semibold text-gray-800">Contact No:</span> {order.shippingAddress?.contactNumber}</p>
                                </div>
                                <div className="space-y-1">
                                    <p><span className="font-semibold text-gray-800">Address:</span> {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.postalCode}</p>
                                    <p><span className="font-semibold text-gray-800">Order Value Total:</span> <span className="text-cyan-700 font-extrabold text-sm">₱{order.totalPrice.toFixed(2)}</span></p>
                                </div>
                            </div>

                            {/* Timeline Context Notices Footer */}
                            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-cyan-700">
                                <div>
                                    {order.status === "pending" && <p className="text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">⏳ Processing Payment Gateways</p>}
                                    {["paid", "shipped", "delivered"].includes(order.status) && <p className="text-green-600 bg-green-50 px-2.5 py-1 rounded-md">✅ Payment Confirmed</p>}
                                </div>
                                <div className="text-gray-400 font-medium text-[11px] text-right space-y-0.5">
                                    {order.status === "shipped" && <p>Shipped on: {new Date(order.updatedAt).toLocaleDateString()}</p>}
                                    {order.status === "delivered" && <p>Delivered on: {new Date(order.updatedAt).toLocaleDateString()}</p>}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default AdminOrders;
