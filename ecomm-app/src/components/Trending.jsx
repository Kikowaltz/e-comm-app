import { useState, useEffect } from "react";
import api from "../api/axios.js";
import { Link } from "react-router-dom";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { HiOutlineArrowLongRight } from "react-icons/hi2";
import { getImageUrl } from "../utils/getImageUrl.js";

export default function Trending () {
    const [allProducts, setAllProducts] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

  

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/products/get/new-and-featured');
            setAllProducts(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);


    if (loading) return <div className="p-4">Loading...</div>;
    if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

    return (
        <div className="relative py-4 flex flex-col gap-4 p-4 ">
            <h1 className="font-semibold text-lg">New & Featured</h1>
            <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
                {allProducts.slice(0, 4).map((product) => (
                <div key={product._id} className="relative group border border-gray-300 bg-white rounded-xl p-4 flex flex-col justify-between hover:shadow-lg transition duration-200">
                    {product.imageUrl ? (
                        <div className="relative w-full h-64 mb-2">
                            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 
                                bg-white p-2 rounded-full shadow-md z-10 hover:bg-gray-100 duration-300 ease-in-out pointer-events-none">
                                <HiOutlineArrowUpRight className="text-gray-700 w-5 h-5" />
                            </div>
                            <Link to={`/product/${product._id}`} className="block">
                                    <div
                                        className="w-full h-64  flex items-center justify-center overflow-hidden rounded-lg cursor-pointer mb-2"
                                    >
                                        <img
                                            src={getImageUrl(product.imageUrl || "/placeholder-shoe.png")}
                                            alt={product.name}
                                            className="w-full h-full object-contain mx-auto group-hover/img:scale-105 transition-transform" />
                                    </div>
                            </Link>
                        </div>
                    ) : (
                        <div className="w-full h-64 flex items-center justify-center text-gray-400 text-sm rounded-lg bg-gray-100 mb-2">
                            No Image Available
                        </div>
                    )}
                    <div className="font-semibold">
                        {product.name}
                    </div>
                    <div className="text-gray-500">
                        {product.collectionType}
                    </div>
                </div>
                ))} 
            </div>
            <Link to='/products?filter=new'>
                <div className="absolute -bottom-5 right-0 p-4">
                    <p className="underline text-black decoration-black cursor-pointer hover:text-gray-600 hover:decoration-gray-600">
                        See more...
                    </p>
                </div>
            </Link>
        </div>   
    );
}
