import { useEffect, useState } from "react";
import api from "../api/axios";
import { getImageUrl } from "../utils/getImageUrl";

const Order = () => {
    const [order, setOrder] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Dynamic extraction: Prepend backend host base URL for static local files
    const BACKEND_BASE_URL = "http://localhost:5000";

    const fetchOrders = async () => {
        setError(null);
        try {
            const { data } = await api.get('/orders/my-orders');
            setOrder(data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to load Orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleCancel = async (orderId) => {
        const confirmCancel = confirm('Are you sure you want to cancel this order?');
        if (!confirmCancel) return;

        try {
            await api.patch(`/orders/${orderId}/cancel`);
            fetchOrders();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to cancel order');
        }
    };

    if (loading) return <div className="text-center py-10 font-medium text-slate-500">Loading Orders...</div>;
    if (error) return <div className="text-center py-10 font-semibold text-red-500">{error}</div>;
    if (order.length === 0) return <div className="text-center py-10 font-medium text-slate-500">No orders found. <Link 
        to='/' className="underline hover:text-gray-800">Back to Home</Link></div>;

    return (
        <div className="max-w-5xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight mb-8">My Orders</h1>
            
            <div className="space-y-6">
                {order.map((singleOrder) => (
                    <div key={singleOrder._id} className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden transition hover:shadow-md">
                        {/* Order Header */}
                        <div className="bg-slate-50 border-b border-slate-100 p-4 sm:px-6 flex flex-wrap justify-between items-center gap-4">
                            <div className="flex items-center gap-6">
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Order Placed</p>
                                    <p className="text-sm font-medium text-slate-700">{new Date(singleOrder.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Amount</p>
                                    <p className="text-sm font-bold text-slate-900">₱{singleOrder.totalPrice.toLocaleString()}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Order ID</p>
                                <p className="text-sm font-mono text-slate-600 font-medium">{singleOrder._id}</p>
                            </div>
                        </div>

                        {/* Order Body Content */}
                        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                            {/* Products Section */}
                            <div className="md:col-span-7 space-y-4">
                                {singleOrder.items.map((item, index) => (
                                    <div key={`${item.product?._id}-${item.size}-${index}`} className="flex items-center gap-4">
                                        <div className="w-16 h-16 shrink-0 rounded-lg bg-slate-50 flex items-center justify-center overflow-hidden">
                                            {item.product?.imageUrl ? (
                                                <img
                                                    src={getImageUrl(item.product.imageUrl)}
                                                    alt={item.name}
                                                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                                                    onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                                                />
                                            ) : (
                                                <span className="text-[10px] text-slate-400 text-center">No image</span>
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-semibold text-slate-900 truncate">{item.name}</h3>
                                            <p className="text-xs text-slate-500 mt-1">Size: <span className="font-medium text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">{item.size}</span></p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Shipping Details */}
                            <div className="md:col-span-5 bg-slate-50/50 p-4 rounded-xl border border-slate-100 space-y-3.5 text-sm text-slate-600">
                                <div>
                                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Shipping Info</span>
                                    <p className="font-medium text-slate-800 leading-relaxed">
                                        {singleOrder.shippingAddress.address}, {singleOrder.shippingAddress.city}, {singleOrder.shippingAddress.postalCode}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">Contact: {singleOrder.shippingAddress.contactNumber}</p>
                                </div>

                                <div className="pt-3 border-t border-slate-200/60">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</span>
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                            singleOrder.status === 'delivered' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                            singleOrder.status === 'shipped' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                            singleOrder.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                                            'bg-slate-100 text-slate-700'
                                        }`}>
                                            {singleOrder.status}
                                        </span>
                                    </div>
                                    
                                    {singleOrder.status === 'shipped' && (
                                        <p className="text-xs font-medium text-blue-600">🚚 Shipped on: {new Date(singleOrder.updatedAt).toLocaleDateString()}</p>
                                    )}
                                    {singleOrder.status === 'delivered' && (
                                        <p className="text-xs font-medium text-emerald-600">✅ Delivered on: {new Date(singleOrder.updatedAt).toLocaleDateString()}</p>
                                    )}
                                </div>

                                {singleOrder.status === 'pending' && (
                                    <div className="pt-2">
                                        <button 
                                            onClick={() => handleCancel(singleOrder._id)}
                                            className="w-full bg-white hover:bg-red-50 text-red-600 hover:text-red-700 border border-slate-200 hover:border-red-200 font-semibold py-2 rounded-lg text-xs transition duration-200 shadow-sm"
                                        >
                                            Cancel Order
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Order;
