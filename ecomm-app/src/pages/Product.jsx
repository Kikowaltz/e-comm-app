import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from '../api/axios.js';
import { getImageUrl } from "../utils/getImageUrl.js";

const Product = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedSizes, setSelectedSizes] = useState({});
    const navigate = useNavigate();
    const { user } = useAuth();
    const { id } = useParams(); 

    useEffect(() => {
        const fetchProduct = async (productId) => {
            setError(false);
            try {
                const { data } = await api.get(`/products/get/${productId}`);
                setProduct(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        
        if (id) {
            fetchProduct(id);
        }
    }, [id]);

    const handleSizeChangeUser = (productId, selectedSize) => {
        setSelectedSizes((prev) => ({ ...prev, [productId]: selectedSize }));
    };

    const handleAddToCart = async (product) => {
        if (!user) { navigate('/login'); return; }
        const chosenSize = selectedSizes[product._id];
        if (!chosenSize) { alert('Please select a size'); return; }

        const sizeDetails = product.sizes.find(s => s.size === chosenSize);
        if (!sizeDetails || sizeDetails.stock <= 0) {
            alert('This size is currently out of stock.');
            return;
        }

        try {
            await api.post('/cart/post', { productId: product._id, size: chosenSize, quantity: 1 });
            alert('Successfully Added to Cart!');
            navigate('/cart');
        } catch (err) {
            alert('Failed to add item to cart. Please try again.');
            console.error(err);
        }
    };

    if (loading) return <p className="text-center p-12 font-semibold text-cyan-700">Loading...</p>;
    if (error) return <p className="text-center p-12 text-red-600 font-bold">Error: {error}</p>;

    // Calculate total overall stock
    const totalStock = product?.sizes?.reduce((total, item) => total + (item.stock || 0), 0) || 0;

    return (
        <div>
            <div className="flex items-center gap-2 text-sm md:text-base font-semibold text-gray-900 tracking-wide mb-4 pl-2">
                {/* Base Shop Link */}
                <Link to="/products" className="hover:text-cyan-700 transition-colors">
                    <span>All</span>
                </Link>
                <span className="text-gray-400 font-normal select-none">/</span>

                {/* Dynamic Collection Type Link */}
                {product?.collectionType && (
                    <>
                        <Link 
                            to={`/products?collectionType=${encodeURIComponent(product.collectionType)}`}
                            className="capitalize hover:text-cyan-700 transition-colors"
                        >
                            <span>{product.collectionType}</span>
                        </Link>
                        <span className="text-gray-400 font-normal select-none">/</span>
                    </>
                )}

                {/* Current Sub-Category (Active State) */}
                <span className="capitalize text-gray-500 font-medium">
                    {product?.category || "Shoes"}
                </span>
            </div>
            <div className="w-full min-h-[calc(100vh-80px)] bg-gray-50/50 flex items-center justify-center p-6 md:p-12">
                <div className="max-w-4xl w-full bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row gap-8 p-6 md:p-8">
                    
                    {/* Left Side: Product Image Card */}
                    {/* Left Side: Product Image Card (Fixed, Uniform Size) */}
                    <div className="flex-1 bg-gray-50 rounded-xl flex items-center justify-center p-6 min-h-[300px] md:min-h-[400px]">
                        {product?.imageUrl ? (
                            <div className="w-full max-w-sm aspect-square flex items-center justify-center bg-transparent"> 
                                <img 
                                    src={getImageUrl(product.imageUrl)} 
                                    alt={product?.name || "Product Image"} 
                                    // aspect-square + object-contain forces uniform proportions without stretching
                                    className="w-full h-full object-contain mix-blend-multiply drop-shadow-md transform hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-gray-400">
                                <span className="text-3xl">👟</span>
                                <p className="text-sm font-medium">No image available</p>
                            </div>
                        )}
                    </div>


                    {/* Right Side: Product Details & Controls */}
                    <div className="flex-1 flex flex-col justify-between py-2">
                        <div>
                            {/* Collection/Gender Tag */}
                            <span className="inline-block px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700 bg-cyan-50 rounded-full mb-3">
                                {product?.collectionType || "Collection"} 
                            </span>
                            <span className="inline-block px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700 bg-cyan-50 rounded-full mb-3">
                                {product?.categoryBySports || ''} 
                            </span>
                            
                            {/* Title */}
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight mb-6">
                                {product?.name}
                            </h1>

                            {/* Sizes Selection UI */}
                            <div className="mb-6">
                                <label 
                                    htmlFor={`size-select-${product?._id}`} 
                                    className="block text-sm font-semibold text-gray-700 mb-2"
                                >
                                    Select Size
                                </label>
                                <div className="relative max-w-xs">
                                    <select 
                                        id={`size-select-${product?._id}`}
                                        value={selectedSizes[product?._id] || ''} 
                                        onChange={(e) => handleSizeChangeUser(product?._id, e.target.value)}
                                        className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-3 pr-10 text-sm font-medium text-gray-800 shadow-sm 
                                        focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 cursor-pointer appearance-none"
                                    >
                                        <option value="">{product?.collectionType == 'Electronics'? 'Choose Variant' : 'Choose a size'}</option>
                                        {product?.sizes?.map((item, index) => (
                                            <option key={index} value={item.size} disabled={item.stock <= 0}>
                                                {item.size.toUpperCase()} {item.stock <= 0 ? '— (Sold Out)' : `(${item.stock} left)`}
                                            </option>
                                        ))}
                                    </select>
                                    {/* Custom Chevron Icon for Dropdown */}
                                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </div>
                            </div>

                            {/* Stock Status Indicator */}
                            <div className="flex items-center gap-2 mb-8">
                                <span className={`w-2 h-2 rounded-full ${totalStock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                                <p className="text-xs font-medium text-gray-500">
                                    {totalStock > 0 ? `Total Available Stock: ${totalStock} pairs` : 'Out of stock completely'}
                                </p>
                            </div>
                        </div>

                        {/* Action Button */}
                        <button
                            type="button"
                            onClick={() => handleAddToCart(product)}
                            className="w-full md:max-w-xs bg-cyan-700 text-white font-semibold py-3 px-6 rounded-xl 
                            hover:bg-cyan-800 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-cyan-100 transition-all duration-200 
                            shadow-md shadow-cyan-700/10 flex items-center justify-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                            Add to Cart
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Product;
