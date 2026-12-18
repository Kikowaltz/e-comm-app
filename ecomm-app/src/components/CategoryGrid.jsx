import image1 from '../assets/CategoryGrid/running.png'
import image2 from '../assets/CategoryGrid/Basketball.png'
import image3 from '../assets/CategoryGrid/accesories.png'
import { Link } from 'react-router-dom';



export default function CategoryGrid() {


  const Category = [
    {
      id: 1,
      image: image1,
      text: "URBAN STREETWEAR",
      link: `/products?categoryBySports=${encodeURIComponent("Running")}`
    },
    {
      id: 2,
      image: image2,
      text: "PEAK PERFORMANCE GEAR",
      link: `/products?categoryBySports=${encodeURIComponent("Basketball")}`
    },
    {
      id: 3,
      image: image3,
      text: "ACCESSORY ESSENTIALS", // Fixed spelling typo
      link: `/products?collectionType=${encodeURIComponent("Electronics")}`
    },
];


  return (
    <div className="relative grid grid-cols-1 gap-3 p-1 md:py-6 lg">
      {Category.map((category) => (
        <div key={category.id} className=''>
          <Link to={category.link}>
            <div className="relative overflow-hidden group cursor-pointer p-3">
                <img className="w-full h-100 object-cover rounded-sm transition-all duration-300
                    group-hover:scale-105 group-hover:sepia-50 group-hover:contrast-125 
                    group-hover:brightness-90 group-hover:opacity-50"
                    src={category.image} 
                    alt="" 
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-4">
                    <span className="text-white font-bold text-xs md:text-lg lg:text-xl 
                        drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] transition-all duration-300 
                        group-hover:scale-110 text-center whitespace-normal p-2">
                        {category.text}
                    </span>
                </div>
            </div>
            </Link>
        </div>
      ))}
    </div>
  );
}
