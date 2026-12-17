import { useState, useEffect } from "react";
import api from "../api/axios.js";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";
import { BiSolidCart } from "react-icons/bi";
import { getImageUrl } from "../utils/getImageUrl.js";

const ProductList = () => {
    const [allProducts, setAllProducts] = useState([]); // Holds the complete backend list safely
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedSizes, setSelectedSizes] = useState({});
    const navigate = useNavigate();
    const { user } = useAuth();
    

    const [searchParams, setSearchParams] = useSearchParams();
    const collectionType = searchParams.get("collectionType");
    const section = searchParams.get("section")
    const category = searchParams.get("category");
    const categoryBySports = searchParams.get("categoryBySports")
    const searchKeyword = searchParams.get("search");
    const filter = searchParams.get("filter");
    const newFeatured = filter === 'new';
    const pageTitle = newFeatured
        ? "New & Featured"
        : collectionType
            ? collectionType
                : section
                    ? section
                    : category
                        ? category
                            : categoryBySports
                                ? categoryBySports
                                    : searchKeyword
                                        ? `Search Results for "${searchKeyword}"`
                                        : "All Products";

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                
                const filter = searchParams.get("filter");
                const collectionType = searchParams.get("collectionType");
                const section = searchParams.get("section")
                const category = searchParams.get("category");
                const categoryBySports =searchParams.get("categoryBySports");
                
                let endpoint = '/products/get';
                
                // ✅ Correctly target the new-and-featured route ONLY when filter is 'new'
                if (filter === 'new') {
                    endpoint = '/products/get/new-and-featured'; 
                } else if (collectionType) {
                    endpoint = `/products/get?collectionType=${collectionType}`;
                } else if (category) {
                    endpoint = `/products/get?category=${category}`;
                } else if (categoryBySports) {
                endpoint = `/products/get?categoryBySports=${categoryBySports}`;
                } else if (section) {
                    endpoint = `/products/get?section=${section}`;
                }

                const { data } = await api.get(endpoint);
                setAllProducts(data);

                const initialSizes = {};
                    data.forEach(product => {
                        if (product.sizes && product.sizes.length > 0) {
                            // Initialize as an empty string so the "select" option is chosen first
                            initialSizes[product._id] = "";
                        }
                    });
                    setSelectedSizes(initialSizes);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [searchParams]); // Only runs once on mount to keep network footprint small

    const triggerZoomModal = (imageSrc) => {
    setZoomedImage(imageSrc);
    setIsZoomed(true);
    };

    // 💡 FRONTEND CLIENT FILTERING (Matches the AdminOrders approach)
    const filteredProducts = allProducts.filter((product) => {
        // 1. Filter by collectionType (Men, Women, Kids, etc.)
        if (collectionType && product.collectionType !== collectionType) {
            return false;
        }
        // 2. Filter by category dropdown values (Shoes, Clothing, etc.)
        if (category && product.category !== category) {
            return false;
        }

         if (categoryBySports && product.categoryBySports !== categoryBySports) {
            return false;
        }

        if (section && product.section !== section) {
            return false;
        }
        // 3. Filter by text bar keyboard input keyword matches
        if (searchKeyword && !product.name.toLowerCase().includes(searchKeyword.toLowerCase())) {

            return false;
        }
        return true;
    });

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

    if (loading) return <p className="text-center p-12 font-semibold text-cyan-700">Loading catalog items...</p>;
    if (error) return <p className="text-center p-12 text-red-600 font-bold">Error: {error}</p>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 mb-6">
                <h1 className="text-2xl font-bold text-gray-800 capitalize">
                    {pageTitle} ({filteredProducts.length})
                </h1>
                
                {/* 💡 Only displays this button if an active filter or search query exists in the URL bar */}
                {(newFeatured || collectionType || category || categoryBySports || searchKeyword) && (
                    <button
                        onClick={() => setSearchParams({})} // Wipes out all search params from the URL cleanly
                        className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-cyan-700 font-bold text-xs md:text-sm px-4 py-2 rounded-3xl border border-gray-200 
                        transition duration-200 focus:outline-none"
                    >
                        View All Products &rarr;
                    </button>
                )}
            </div>
            
            {filteredProducts.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                    <p className="text-lg font-medium">No products match this classification category yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => {
                        const isTotalOutOfStock = !product.sizes || product.sizes.reduce((acc, curr) => acc + curr.stock, 0) === 0;

                        return (
                            <div key={product._id} className="border border-gray-200 bg-white rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition duration-200">
                                <div>
                                    {product.imageUrl ? (
                                        <Link to={`/product/${product._id}`} className="block">
                                            <div 
                                                className="w-full h-64 bg-gray-100 flex items-center justify-center overflow-hidden rounded-lg cursor-pointer mb-2"
                                            >
                                                <img 
                                                    src={getImageUrl(product.imageUrl || "/placeholder-shoe.png")} 
                                                    alt={product.name} 
                                                    className="w-full h-full object-cover mx-auto group-hover/img:scale-105 transition-transform"
                                                />
                                            </div>
                                        </Link>
                                    ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                                        No Image Available
                                    </div>
                                     )}
                                        <div>
                                            <h3 className="font-bold text-gray-900 text-base line-clamp-1">{product.name}</h3>
                                            <p className="text-cyan-700 font-extrabold text-lg mt-1">₱{product.price}</p>
                                            <p className="text-xs font-semibold">Stock: {product.sizes ? product.sizes.reduce((sum, item) => sum + item.stock, 0) : 0}</p>
                                        </div>
                                    
                                    <div className="mt-3 flex items-center justify-between">
                                        <label htmlFor={`size-select-${product._id}`} className="text-xs font-semibold text-gray-500">
                                            Size: 
                                        </label>
                                        
                                        {!isTotalOutOfStock ? (
                                            <select 
                                                id={`size-select-${product._id}`}
                                                value={selectedSizes[product._id] || ''} 
                                                onChange={(e) => handleSizeChangeUser(product._id, e.target.value)}
                                                className="text-xs font-semibold border border-gray-300 rounded px-2 py-1 bg-gray-50 text-gray-700 focus:outline-cyan-600 cursor-pointer"
                                            >
                                                {/* This displays "select" as the first option */}
                                                <option value="">Select</option>
                                                
                                                {/* Render the rest of the sizes (Fragment removed for valid HTML structure) */}
                                                {product.sizes.map((item, index) => (
                                                    <option key={index} value={item.size} disabled={item.stock <= 0}>
                                                        {item.size.toUpperCase()} {item.stock <= 0 ? '(Sold Out)' : ''}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <span className="text-xs font-bold text-red-500">Out of stock</span>
                                        )}
                                    </div>
                                </div>

                                <button 
                                    onClick={() => handleAddToCart(product)}
                                    disabled={isTotalOutOfStock}
                                    className={`w-full mt-5 py-2 rounded-xl text-sm font-bold transition duration-200 cursor-pointer text-center
                                        ${isTotalOutOfStock 
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                            : 'bg-cyan-700 text-white hover:bg-cyan-800 shadow-sm'
                                        }`}
                                >
                                    <div className="flex justify-center items-center">
                                        {isTotalOutOfStock ? 'Sold Out' : 'Add to Cart ' }
                                        <BiSolidCart className="p-1" size='1.5rem'/>
                                    </div>
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default ProductList;
