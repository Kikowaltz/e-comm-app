import { useState, useEffect, useRef } from "react";
import api from "../../api/axios.js";
import { useAuth } from '../../context/AuthContext.jsx';
import { useNavigate, useParams } from "react-router-dom";
import { getImageUrl } from "../../utils/getImageUrl.js";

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

const EditProduct = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [sizes, setSizes] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedCategoryBySports, setSelectedCategoryBySports] = useState('');
    const [collectionType, setCollectionType] = useState('Men');

    const [currentImageUrl, setCurrentImageUrl] = useState('');
    const [imagePreview, setImagePreview] = useState('');
    const [imageFile, setImageFile] = useState(null); 

    const [error, setError] = useState(null);
    const { isAdmin } = useAuth();
    const { id } = useParams();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const fetchEditProduct = async () => {
        try {
            const { data } = await api.get(`/products/get/${id}`); 
            setName(data.name);
            setPrice(data.price);
            setSizes(data.sizes || []);
            setSelectedCategory(data.category || ''); 
            setSelectedCategoryBySports(data.categoryBySports || '');
            setCollectionType(data.collectionType || 'Men'); 
            setCurrentImageUrl(data.imageUrl || ''); 
        } catch (error) {
            console.error('Error fetching product data:', error);
            setError('Failed to load product details.');
        }
    };

    useEffect(() => {
        if (!isAdmin) {
            navigate('/');
            return;
        }
        fetchEditProduct();
    }, [id, isAdmin]);

    const handleCategoryChange = (e) => {
        const value = e.target.value;
        setSelectedCategory(value);
        if (value !== "Shoes & Footwear") {
            setSelectedCategoryBySports('');
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!isAdmin) { navigate('/login'); return; }
        if (!selectedCategory) { alert('Please select a category.'); return; }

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

            const validSizes = sizes.filter(s => s.size && s.size.trim() !== '');
            formData.append('sizes', JSON.stringify(validSizes));

            if (imageFile) {
                formData.append('image', imageFile); 
            }

            const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;
            const token = userInfo?.token || '';

            await api.patch(`/products/update/${id}`, formData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            alert('Product successfully updated!');
            navigate('/admin/products'); 
        } catch (error) {
            setError(error.response?.data?.message || error.message);
        }
    };

    const handleAddStock = () => {
        setSizes([...sizes, { size: '', stock: 1 }]);
    };

    const handleSizeChange = (index, field, value) => {
        const updatedSizes = sizes.map((item, i) =>
            i === index ? { ...item, [field]: value } : item
        );
        setSizes(updatedSizes);
    };

    const handleRemoveSize = (index) => {
        const updatedSizes = sizes.filter((_, i) => i !== index);
        setSizes(updatedSizes);
    }; 

    const activePreviewSrc = imagePreview || (currentImageUrl ? `http://localhost:5000${currentImageUrl}` : null);

    return (
        <div className="max-w-6xl mx-auto p-4 sm:p-8 bg-gray-50 min-h-screen">
            <h2 className="font-bold text-xl sm:text-2xl text-gray-800 mb-6">Edit Product</h2>
            
            {error && (
                <div className="mb-4 p-3 rounded bg-red-50 border border-red-200 text-red-600 text-sm">
                    {error}
                </div>
            )}

            <form 
                onSubmit={handleSubmit} 
                className="bg-white border border-gray-200 rounded-md shadow-sm p-6"
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    <div className="lg:col-span-3 flex flex-col">
                        <div 
                            onClick={() => fileInputRef.current?.click()}
                            className="border border-gray-300 rounded-sm h-48 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition overflow-hidden relative group p-2"
                        >
                            {activePreviewSrc ? (
                                <>
                                    <img 
                                        src={getImageUrl(activePreviewSrc)} 
                                        alt="Product preview" 
                                        className="w-full h-full object-contain"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                                        <span className="text-white text-xs font-semibold tracking-wider uppercase">
                                            Change Image
                                        </span>
                                    </div>
                                </>
                            ) : (
                                <div className="flex flex-col items-center text-gray-500">
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        className="h-7 w-7 mb-2 text-gray-500" 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor" 
                                        strokeWidth={1.75}
                                    >
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                        <circle cx="8.5" cy="8.5" r="1.5" />
                                        <polyline points="21 15 16 10 5 21" />
                                    </svg>
                                    <span className="text-xs font-medium tracking-wide uppercase text-gray-500">
                                        UPLOAD IMAGE
                                    </span>
                                </div>
                            )}
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            capture="environment"
                            onChange={handleImageChange}
                            className="hidden"
                        />
                        <p className="text-[11px] text-gray-400 mt-1.5 text-center">
                            Click box to replace current image
                        </p>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                Product Name:
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-[#0e7490]"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                Price:
                            </label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                                min="1"
                                className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-[#0e7490]"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                Select Category:
                            </label>
                            <select
                                value={selectedCategory}
                                onChange={handleCategoryChange} 
                                required
                                className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:border-[#0e7490]"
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
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                    Category By Sports:
                                </label>
                                <select 
                                    value={selectedCategoryBySports} 
                                    onChange={(e) => setSelectedCategoryBySports(e.target.value)}
                                    required
                                    className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:border-[#0e7490]"
                                >
                                    <option value="">Select a sport...</option>
                                    {SPORTS_LIST.map((sport) => (
                                        <option key={sport} value={sport}>{sport}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                Select Collection:
                            </label>
                            <select 
                                value={collectionType} 
                                onChange={(e) => setCollectionType(e.target.value)} 
                                required
                                className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:border-[#0e7490]"
                            >
                                <option value="Men">Men</option>
                                <option value="Women">Women</option>
                                <option value="Kids">Kids</option>
                                <option value="Electronics">Electronics</option>
                            </select>
                        </div>
                    </div>

                    <div className="lg:col-span-4 border border-gray-300 rounded-sm p-4 flex flex-col">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Sizes and Stock
                        </label>
                        
                        <div>
                            <button 
                                type="button" 
                                onClick={handleAddStock}
                                className="bg-[#0e7490] hover:bg-[#0c627a] text-white text-xs font-medium px-3.5 py-2 rounded-sm transition cursor-pointer"
                            >
                                + Add Size/Stock
                            </button>
                        </div>

                        <div className="mt-4 space-y-2.5 max-h-60 overflow-y-auto pr-1">
                            {sizes.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        placeholder="Size"
                                        value={item.size}
                                        onChange={(e) => handleSizeChange(index, 'size', e.target.value)}
                                        required
                                        className="w-1/2 border border-gray-300 rounded-sm px-2.5 py-1.5 text-xs uppercase text-gray-800 focus:outline-none focus:border-[#0e7490]"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Stock"
                                        value={item.stock}
                                        onChange={(e) => handleSizeChange(index, 'stock', Number(e.target.value))}
                                        required
                                        min="0"
                                        className="w-1/2 border border-gray-300 rounded-sm px-2.5 py-1.5 text-xs text-gray-800 focus:outline-none focus:border-[#0e7490]"
                                    />
                                    <button 
                                        type="button" 
                                        onClick={() => handleRemoveSize(index)}
                                        title="Remove size"
                                        className="text-red-600 hover:text-red-800 text-xs font-semibold px-1.5 py-1 cursor-pointer"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-6 pt-2 flex items-center gap-2.5">
                    <button 
                        type="submit"
                        className="bg-[#0e7490] hover:bg-[#0c627a] text-white text-xs font-medium px-5 py-2 rounded-sm transition cursor-pointer"
                    >
                        Save
                    </button>
                    <button 
                        type="button" 
                        onClick={() => navigate('/admin/products')}
                        className="bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-medium px-5 py-2 rounded-sm transition cursor-pointer"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditProduct;
