import { useState, useEffect } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import { getImageUrl } from "../utils/getImageUrl.js";


const Cart = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user, isAdmin } = useAuth();
    const navigate = useNavigate();

    // per-item shipping form state, keyed by `${productId}-${size}`
    const [shippingInfo, setShippingInfo] = useState({});
    const [checkoutErrors, setCheckoutErrors] = useState({});

    const fetchCart = async () => {
        try {
            const { data } = await api.get('/cart/get');
            setCart(data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to load cart');
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchCart();
    }, []);

    const handleRemove = async (productId, size) => {
        try {
            await api.delete('/cart/delete', { data: { productId, size } });
            fetchCart();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to remove item');
        }
    };

    const handleQuantityChange = async (productId, size, quantity) => {
        try {
            await api.patch('/cart/update', { productId, size, quantity });
            fetchCart();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to add');
        }
    };

    const updateShippingField = (key, field, value) => {
        setShippingInfo((prev) => ({
            ...prev,
            [key]: { ...prev[key], [field]: value }
        }));
    };

    const handleCheckout = async (item, key) => {
        const info = shippingInfo[key] || {};
        if (!info.address?.trim() || !info.city?.trim() || !info.postalCode?.trim() || !info.contactNumber?.trim()) {
            setCheckoutErrors((prev) => ({ ...prev, [key]: 'Enter your Complete Address' }));
            return;
        }
        setCheckoutErrors((prev) => ({ ...prev, [key]: null }));
        try {
            await api.post('/orders', {
                shippingAddress: {
                    address: info.address,
                    city: info.city,
                    postalCode: Number(info.postalCode),
                    contactNumber: Number(info.contactNumber)
                },
                items: [{ productId: item.product._id, size: item.size }]
            });
            navigate('/orders/my-orders');
        } catch (error) {
            setCheckoutErrors((prev) => ({
                ...prev,
                [key]: error.response?.data?.message || 'Failed to place order'
            }));
        }
    };

    if (loading) return <div className="text-center py-10 font-medium text-slate-500">Loading Cart...</div>;
    if (error) return <div className="text-center py-10 font-semibold text-red-500">{error}</div>;
    if (!cart || cart.items.length === 0) return <div className="text-center py-10 font-medium text-slate-500">Your cart is empty. <Link 
        to='/' className="underline hover:text-gray-800">Back to Home</Link></div>;

    const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

        return (
        <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-8">My Cart</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Product Items & Per-item shipping details */}
                <div className="lg:col-span-8 space-y-6">
                    {cart.items.map((item) => {
                        const key = `${item.product._id}-${item.size}`;
                        const info = shippingInfo[key] || {};
                        
                        return (
                            <div key={key} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm transition hover:shadow-md flex flex-col gap-4">
                                <div className="flex gap-4">
                                    <div className="w-24 h-24 bg-slate-50 rounded-lg flex items-center justify-center p-2 border border-slate-100 flex-shrink-0">
                                        <img 
                                            src={getImageUrl(item.product.imageUrl || "/placeholder.jpg")} 
                                            alt={item.product.name} 
                                            className="max-h-full max-w-full object-contain mix-blend-multiply"
                                        />
                                    </div>

                                    <div className="flex-1 flex flex-col justify-between min-w-0">
                                        <div>
                                            <div className="flex justify-between items-start gap-2">
                                                <h3 className="font-semibold text-base text-slate-800 truncate">{item.product.name}</h3>
                                                {(user && !isAdmin) && (
                                                    <button 
                                                        onClick={() => handleRemove(item.product._id, item.size)} 
                                                        className="text-slate-400 hover:text-red-500 transition-colors p-1"
                                                        title="Remove Item"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                    </button>
                                                )}
                                            </div>
                                            <p className="text-xs text-slate-400 mt-0.5">Size: <span className="font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">{item.size}</span></p>
                                        </div>
                                        
                                        <div className="flex justify-between items-center mt-2">
                                            <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 overflow-hidden">
                                                <label className="text-xs px-2 text-slate-400 font-medium">Qty:</label>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={item.quantity}
                                                    onChange={(e) => handleQuantityChange(item.product._id, item.size, Number(e.target.value))}
                                                    className="font-semibold text-sm w-12 text-center text-slate-700 bg-white py-1 focus:outline-none border-l border-slate-200"
                                                />
                                            </div>
                                            <span className="font-bold text-base text-slate-900">₱{(item.product.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Shipping Information Fields for individual checkouts */}
                                {(user && !isAdmin) && (
                                    <div className="pt-4 border-t border-slate-100 bg-slate-50/50 p-4 rounded-xl space-y-3">
                                        <div className="flex justify-between items-center">
                                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Delivery Details for this item</h4>
                                            {checkoutErrors[key] && <p className="text-xs text-red-500 font-medium">{checkoutErrors[key]}</p>}
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <input
                                                type="text"
                                                placeholder="Street Address"
                                                value={info.address || ''}
                                                onChange={(e) => updateShippingField(key, 'address', e.target.value)}
                                                className="w-full border border-slate-200 px-3 py-2 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                            />
                                            <input
                                                type="text"
                                                placeholder="City"
                                                value={info.city || ''}
                                                onChange={(e) => updateShippingField(key, 'city', e.target.value)}
                                                className="w-full border border-slate-200 px-3 py-2 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Postal Code"
                                                value={info.postalCode || ''}
                                                onChange={(e) => updateShippingField(key, 'postalCode', e.target.value)}
                                                className="w-full border border-slate-200 px-3 py-2 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Contact Number"
                                                value={info.contactNumber || ''}
                                                onChange={(e) => updateShippingField(key, 'contactNumber', e.target.value)}
                                                className="w-full border border-slate-200 px-3 py-2 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                            />
                                        </div>
                                        <button 
                                            onClick={() => handleCheckout(item, key)}
                                            className="w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2.5 rounded-lg transition shadow-sm"
                                        >
                                            Checkout This Item
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Right Column: Global Summary Side Panel */}
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-6">
                    <h2 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">Cart Total Summary</h2>
                    <div className="flex justify-between items-center text-sm text-slate-600 mb-4">
                        <span>Items Count</span>
                        <span className="font-semibold text-slate-800">{cart.items.reduce((sum, i) => sum + i.quantity, 0)} items</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-slate-100 font-bold text-xl text-slate-900">
                        <span>Grand Total:</span>
                        <span className="text-blue-600">₱{total.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-slate-400 text-center mt-4 leading-normal">
                        Fill in your shipping credentials inside the individual item forms above to purchase products.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Cart;
