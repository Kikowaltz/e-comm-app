import { useState, useEffect } from "react";
import api from '../../api/axios'
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { useSearchParams } from "react-router-dom";
import { getImageUrl } from "../../utils/getImageUrl";

// Static configurations mapping array right above your component definition
const CATEGORY_MAP = {
    "Apparel & Fashion": ["Men's Apparel", "Women's Apparel", "Shoes & Footwear", "Bags & Luggage"],
    "Electronics & Gadgets": ["Phones & Tablets", "Audio & Headphones", "Smartwatches & Wearables", "Power & Chargers"]
};

const SPORTS_LIST = [
    "Basketball", "Running", "Fashion", "Training", "Gym", 
    "Crossfit", "Walking", "Track & Field", "Soccer", "Football", 
    "Tennis", "Badminton", "Volleyball", "Baseball", "Hiking", 
    "Trail Running", "Climbing", "Trekking", "Skateboarding", "Golf", "Cycling"
];

const AdminProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [sizes, setSizes] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(''); // Simplified Category State
    const [selectedCategoryBySports, setSelectedCategoryBySports] = useState('')
    const [collectionType, setCollectionType] = useState('Men');
    const [imageFile, setImageFile] = useState(null);

    const [searchParams, setSearchParams] = useSearchParams();
    const searchKeyword = searchParams.get("search");

    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);

    const [isZoomed, setIsZoomed] = useState(false);
    const [zoomedImage, setZoomedImage] = useState(null);

    // Simplified: Only fetches products now!
    const fetchProduct = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/products/get');
            setProducts(data);
        } catch (error) {
            setError(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, []);

    const triggerZoomModal = (imageSrc) => {
        setZoomedImage(imageSrc);
        setIsZoomed(true);
    };

    // Helper function to clear form inputs safely
    const resetForm = () => {
        setName('');
        setPrice('');
        setSizes([]);
        setSelectedCategory('');
        setCollectionType('Men');
        setImageFile(null); 
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedCategory) {
            alert('Please select a category.');
            return;
        }

        if(!imageFile){
            alert('Please select an image file to upload');
            return;
        }

        // Automatically determine the correct column header label section
        const parentSection = Object.keys(CATEGORY_MAP).find(section => 
            CATEGORY_MAP[section].includes(selectedCategory)
        );

        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('price', Number(price));
            formData.append('category', selectedCategory);
            formData.append('categoryBySports', selectedCategoryBySports);
            formData.append('section', parentSection);
            formData.append('collectionType', collectionType);
            
            // 'image' must exactly match upload.single('image') in your backend router configuration
            formData.append('image', imageFile);

            // Filter out empty rows and stringify the complex array schema for backend parsing
            const validSizes = sizes.filter(s => s.size.trim() !== '');
            formData.append('sizes', JSON.stringify(validSizes));

            // 🔥 UPDATED: Submit payload with explicit multi-part configurations
            const res = await api.post('/products/post', formData, {
                headers: {
                    // Do NOT set standard 'Content-Type': 'multipart/form-data' header. 
                    // Axios automatically assigns the cryptographic boundary payload tokens.
                }
            });
            await fetchProduct(); 
            resetForm(); // Clears fields cleanly
        } catch (error) {
            setError(error.response?.data?.message || error.message);
        }
    };

    const handleAddStock = () => {
        setSizes([...sizes, { size: '', stock: 1 }]);
    };

    const handleSizeChange = (index, field, value) => {
        const updated = [...sizes];
        updated[index] = { ...updated[index], [field]: value };
        setSizes(updated);
    };

    const handleRemoveSize = (index) => {
        const updatedSizes = sizes.filter((_, i) => i !== index);
        setSizes(updatedSizes);
    };

    const handleRemoveProduct = async (productId) => {
        const actionConfirm = confirm('Are you sure you want to delete this product?');
        if (!actionConfirm) return;

        try {
            await api.delete(`/products/delete/${productId}`);
            // Optimistic UI state update instead of refetching everything
            setProducts((prev) => prev.filter(p => p._id !== productId));
        } catch (error) {
            setError(error.message);
        }

    };
    const handleSearchChange = (e) => {
        const value = e.target.value; // ✅ Extract value safely
            if (value) {
                setSearchParams({ search: value }, { replace: true });
            } else {
                setSearchParams({}, { replace: true }); // ✅ Clears the query from the URL if empty
            }
        };

    const filteredProducts = products.filter((product) => {
        if (!searchKeyword) return true;
        return product.name.toLowerCase().includes(searchKeyword.toLowerCase());
    });
    
    if (loading) return <p className="p-6 text-center">Loading products...</p>;
    if (error) return <p className="p-6 text-center" style={{ color: "red" }}>Error: {error} <button onClick={() => setError(null)} className="underline ml-2">Dismiss</button></p>;
    
    return (
        <div className="max-w-6xl mx-auto p-4 sm:p-6 bg-white min-h-screen">
            <h1 className="font-bold text-xl sm:text-2xl mb-4">Products ({filteredProducts.length})</h1>
            
            <div className="pb-6 border-b flex justify-between items-center">
                {!showForm && (
                    <>
                        <div>
                            <button
                                className='flex items-center justify-center bg-cyan-700 text-gray-100 text-xs sm:text-base
                                px-4 py-1 sm:py-2 rounded-sm font-semibold cursor-pointer shadow-md hover:bg-cyan-600 transition-all duration-200 w-full sm:w-auto'
                                onClick={() => setShowForm(true)}
                            >
                                <FaPlus className="pr-2" size='1.3rem' />Add Product
                            </button>
                        </div>

                        <div className="">
                            <input
                                className="w-full bg-gray-100 rounded-3xl py-2 pl-4 pr-10 text-sm font-semibold focus:outline-none focus:ring-2 hover:border-none focus:ring-gray-300 hover:ring-2 hover:ring-gray-300 transition duration-200"
                                type="text"
                                placeholder="Search"
                                value={searchKeyword || ''}
                                onChange={handleSearchChange}
                            />
                        </div>
                    </>
                )}
                {showForm && (
                    <div className="relative border mt-4 border-gray-300 shadow-lg rounded-md w-full bg-white p-4 sm:p-6 z-20">
                        <form onSubmit={handleSubmit}>
                            {/* Responsive Form Layout: stacks on mobile, columns on md+ */}
                            <div className="flex flex-col md:flex-row gap-5 w-full">
                                <div className="flex justify-center md:justify-start">
                                    <input 
                                        type="file" 
                                        id="image-upload" 
                                        accept="image/*" 
                                        capture="environment"
                                        onChange={(e) => setImageFile(e.target.files[0])} 
                                        className="hidden"
                                        required 
                                    />
                                    
                                    <label 
                                        htmlFor="image-upload" 
                                        className="group relative flex flex-col items-center justify-center border border-gray-300 
                                            w-full sm:w-36 h-36 bg-white cursor-pointer hover:border-gray-400 hover:bg-gray-50 
                                            transition-all duration-200 text-center p-4 rounded-sm overflow-hidden"
                                    >
                                    {imageFile ? (
                                        <img 
                                            src={URL.createObjectURL(imageFile)} 
                                            alt="Preview" 
                                            className="w-full h-full object-cover absolute inset-0"
                                            onLoad={(e) => URL.revokeObjectURL(e.target.src)} 
                                        />
                                    ) : (
                                        <>
                                            <svg 
                                                className="w-8 h-8 text-slate-500 mb-2 transition-transform group-hover:scale-105" 
                                                fill="none" 
                                                stroke="currentColor" 
                                                viewBox="0 0 24 24"
                                            >
                                                <path 
                                                    strokeLinecap="round" 
                                                    strokeLinejoin="round" 
                                                    strokeWidth="1.5" 
                                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                                                />
                                            </svg>
                                            <span className="text-slate-500 font-semibold text-xs tracking-wide uppercase">
                                                Upload Image
                                            </span>
                                        </>
                                    )}
                                    </label>
                                </div>

                                <div className="flex-1 *:mb-3 *:rounded-sm *:border *:p-1 *:border-gray-300 *:text-sm
                                    [&_*]:ring-0 [&_*]:focus:ring-0 [&_*]:shadow-none [&_*]:focus:shadow-none">
                                    <div className="flex flex-col">
                                        <label className="mb-1 font-medium">Product Name:</label>
                                        <input 
                                            type="text" 
                                            name="name" 
                                            value={name}
                                            onChange={(e) => setName(e.target.value)} 
                                            required
                                            className="w-full border border-gray-400 p-2 rounded"
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <label className="mb-1 font-medium">Price:</label>
                                        <input
                                            type="number"
                                            min='1'
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            required
                                            className="w-full border border-gray-400 p-2 rounded"
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <label className="mb-1 font-medium">Select Category:</label>
                                        <select
                                            value={selectedCategory}
                                            onChange={(e) => setSelectedCategory(e.target.value)}
                                            required
                                            className="w-full border border-gray-400 p-2 rounded bg-white"
                                        >
                                            <option value="">None</option>
                                            {Object.keys(CATEGORY_MAP).map((section) => (
                                                <optgroup key={section} label={section.toUpperCase()}>
                                                    {CATEGORY_MAP[section].map((cat) => (
                                                        <option key={cat} value={cat}>
                                                            {cat}
                                                        </option>
                                                    ))}
                                                </optgroup>
                                            ))}
                                        </select>
                                    </div>
                                    {selectedCategory === "Shoes & Footwear" && (
                                    <div className="flex flex-col">
                                        <label className="mb-1 font-medium">Category By Sports</label>
                                        <select value={selectedCategoryBySports}
                                            onChange={(e) => setSelectedCategoryBySports(e.target.value)}
                                            required
                                            className="w-full border border-gray-400 p-2 rounded bg-white"
                                            >
                                                <option value="">Select a sport...</option>
                                                {SPORTS_LIST.map((sport) => (
                                                    <option key={sport} value={sport}>{sport}</option>
                                                ))}
                                        </select>
                                    </div>
                                    )}
                                    <div className="flex flex-col">
                                        <label className="mb-1 font-medium">Select Collection:</label>
                                        <select 
                                            value={collectionType} 
                                            onChange={(e) => setCollectionType(e.target.value)} 
                                            required
                                            className="w-full border border-gray-400 p-2 rounded bg-white"
                                        >
                                            <option value="Men">Men</option>
                                            <option value="Women">Women</option>
                                            <option value="Kids">Kids</option>
                                            <option value="Electronics">Electronics</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="border p-3 rounded-sm border-gray-300 shadow-sm mb-2 flex-1">
                                    <div>
                                        <label className="font-semibold text-gray-700 block mb-2">Sizes and Stock</label>
                                        {sizes.map((row, index) => (
                                            <div key={index} className="flex items-center gap-2 my-2">
                                                <input 
                                                    type="text" 
                                                    name="size" 
                                                    placeholder="Size"
                                                    value={row.size}
                                                    onChange={(e) => handleSizeChange(index, 'size', e.target.value)}
                                                    required
                                                    className="w-1/2 border border-gray-300 rounded-sm p-1.5 text-sm"
                                                />
                                                <input 
                                                    type="number" 
                                                    name="stock" 
                                                    min='0'
                                                    placeholder="Stock"
                                                    value={row.stock}
                                                    onChange={(e) => handleSizeChange(index, 'stock', Number(e.target.value))}
                                                    required
                                                    className="w-1/2 border border-gray-300 rounded-sm p-1.5 text-sm"
                                                />
                                                <button 
                                                    type="button" 
                                                    onClick={() => handleRemoveSize(index)} 
                                                    className="p-1.5 bg-gray-200 hover:bg-red-400 rounded-full transition-all duration-200 cursor-pointer text-gray-700 hover:text-white"
                                                >
                                                    <IoClose />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-3">
                                        <button 
                                            type="button"
                                            className='flex items-center bg-cyan-700 text-gray-100 px-3 py-1.5 rounded-sm 
                                            cursor-pointer font-normal hover:bg-cyan-600 transition-all duration-200 text-sm' 
                                            onClick={handleAddStock}>
                                            <FaPlus className="pr-1" size='.9rem' />Add Size/Stock
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2 border-t border-gray-300 mt-4 pt-4 font-semibold">
                                <button className="bg-cyan-700 text-gray-100 hover:bg-cyan-600 px-4 py-2 rounded-sm cursor-pointer" type="submit">Save</button>
                                <button className="bg-red-600 text-gray-100 hover:bg-red-500 px-4 py-2 rounded-sm cursor-pointer" type="button" onClick={resetForm}>Cancel</button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
            {filteredProducts.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                    <p className="text-lg font-medium">No products match this classification category yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
                    {filteredProducts.map((product) => ( 
                        <div key={product._id} className="border border-gray-200 bg-white shadow-sm rounded-xl p-4 hover:shadow-md transition duration-200 flex flex-col justify-between">
                            <div>
                                <div className="w-full aspect-square relative rounded-xl overflow-hidden bg-gray-100">
                                    {product.imageUrl ? (
                                        <div 
                                            onClick={() => triggerZoomModal(product.imageUrl ? getImageUrl(product.imageUrl) : "/placeholder-shoe.png")}
                                            className="w-full h-full bg-gray-100 flex items-center justify-center overflow-hidden cursor-zoom-in"
                                            title="Click image to zoom full screen"
                                        >
                                            <img y
                                                src={getImageUrl(product.imageUrl || "/placeholder-shoe.png")} 
                                                alt={product.name} 
                                                className="w-full h-full object-contain transition-transform hover:scale-105"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                                            No Image Available
                                        </div>
                                    )}

                                    {isZoomed && (
                                        <div 
                                            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
                                            onClick={() => {
                                                setIsZoomed(false);
                                                setZoomedImage(null);
                                            }}
                                        >
                                            <div className="max-w-4xl max-h-[85vh] p-2 flex items-center justify-center">
                                                <img 
                                                    src={zoomedImage} 
                                                    alt="High Resolution Zoom View" 
                                                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl select-none"
                                                />
                                            </div>
                                            <button className="absolute top-6 right-6 text-gray-400 hover:text-white text-xl font-light transition">
                                                ✕
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className="border p-2.5 mt-3 rounded-lg border-gray-300">
                                    <h3 className="font-bold text-base truncate">{product.name}</h3>
                                    <p className="font-bold text-xs text-green-700 mt-0.5">
                                        Category: {product.category} ({product.section})
                                    </p>
                                    {product.categoryBySports && (
                                        <p className="font-bold text-xs text-green-700 mt-1">
                                            Category By Sports: {product.categoryBySports}
                                        </p>
                                    )}
                                    <p style={{ fontSize: '0.85rem', color: '#2eca81', fontWeight: 'bold' }} className="mt-1">
                                        Collection: {product.collectionType || "None"}
                                    </p>
                                    <p className="font-bold text-lg text-cyan-700 mt-1">₱{product.price}</p>

                                    <p className="font-semibold text-gray-600 text-sm mt-1">Stock: {product.sizes.reduce((total, item) => total + item.stock, 0)}</p>
                                    <p className="font-semibold text-gray-600 text-sm truncate mt-0.5">
                                        Sizes: {product.sizes.map(item => `${item.size} (${item.stock})`).join(', ')}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex justify-between gap-2 pt-3 mt-2 border-t border-gray-100">
                                <button 
                                    onClick={() => navigate(`/admin/edit-product/${product._id}`)}
                                    className="flex-1 text-xs font-bold border border-gray-300 rounded-md py-2 bg-gray-50 text-gray-700 cursor-pointer hover:bg-gray-100 transition"
                                >
                                    Edit
                                </button>
                                <button 
                                    onClick={() => handleRemoveProduct(product._id)}
                                    className="flex-1 text-xs font-bold border border-gray-300 rounded-md py-2 bg-red-500 text-white hover:bg-red-600 transition cursor-pointer"
                                >
                                    Delete
                                </button>  
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminProductList;