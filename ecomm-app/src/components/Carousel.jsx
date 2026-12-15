import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import Image1 from '../assets/Carousel/nike.png'
import Image2 from '../assets/Carousel/nikemodel.png'
import Image3 from '../assets/Carousel/iphone.png'
import { TiArrowRight } from "react-icons/ti";

export default function EmblaCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false }, [
    Autoplay({ delay: 5000, stopOnInteraction: false })
  ])

  const [selectedIndex, setSelectedIndex] = useState(0)

  const goToPrev = () => emblaApi?.scrollPrev()
  const goToNext = () => emblaApi?.scrollNext()

  const scrollTo = useCallback((index) => emblaApi?.scrollTo(index), [emblaApi])

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!emblaApi) return

    onSelect(emblaApi)
    emblaApi.on('reInit', onSelect)
    emblaApi.on('select', onSelect)
  }, [emblaApi, onSelect])

  const ImageList = [
    {
        id: 1,
        img: Image1,
        title: "Your Everyday Run, Supercharged.",
        description:"maximum-cushion daily running shoe engineered for ultimate comfort and shock absorption.",
        bgGradient: "bg-gradient-to-l from-cyan-600 to-cyan-900",
        buttonBg: "bg-cyan-400 hover:bg-cyan-300 text-red-950",
        buttonText: "Explore the Vomero",
        link: '/product/6ac1f7816372469247c7239a'
        
    },
    {
        id: 2,
        img: Image3,
        title: "iPhone 18 Pro Max: Tomorrow’s tech, in your hands today.",
        description:"The ultimate AI powerhouse is finally here.",
        bgGradient: "bg-gradient-to-l from-purple-400 to-purple-950",
        buttonText: "Discover IPhone 18 Pro Max",
        link: '/product/6abe6f7ca3f5edf9476d6513'

    },
    {
        id: 3,
        img: Image2,
        title: "Up to 50% off on Selected Items",
        description:"Don't miss out!",
        bgGradient: "bg-gradient-to-l from-teal-600 to-slate-900",
        buttonText: "Shop Now",
        link:'/products'
    },
    
]

    return (
    /* 1. Breaks out to 100% of the browser viewport width, ignoring parent padding/containers */
    <div className="relative -mx-4 md:-mx-6">
      <div className="embla relative w-full">
        <div className="overflow-hidden w-full" ref={emblaRef}>
          <div className="flex touch-pan-y touch-pinch-zoom">
            {ImageList.map((image) => (
              <div
                key={image.id}
                className={`flex-none w-full min-w-0 h-auto md:h-[500px] ${image.bgGradient}`}
              >
                {/* 2. Inner container keeps your text & image aligned nicely while the gradient hits both screen edges */}
                <div className="max-w-7xl mx-auto h-full flex flex-row items-center justify-between px-6 md:px-12 py-8 md:py-0">
                  <div className="flex-1 max-w-xl text-white z-10 min-w-0">
                    <h2 className="text-xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                      {image.title}
                    </h2>
                    <p className="text-lg md:text-xl mt-4 font-medium text-gray-200">
                      {image.description}
                    </p>
                    <div>
                      <Link
                        to={image.link}
                        className="inline-block cursor-pointer mr-2 mt-8 p-2 md:text-base text-xs font-bold rounded-lg transition bg-white text-black hover:bg-gray-200"
                      >
                        {image.buttonText}
                      </Link>
                      <Link
                        to="/products"
                        className="inline-flex items-center border border-white text-white p-2 rounded-lg cursor-pointer hover:border-gray-300 hover:text-gray-300 mt-2 text-xs md:text-base"
                      >
                        View All Products <TiArrowRight />
                      </Link>
                    </div>
                  </div>

                  {/* Right-aligned Product Image Container */}
                  <div className="flex-1 w-full flex justify-end items-center max-w-md md:max-w-xl min-w-0">
                    <img
                      src={image.img}
                      alt={image.title}
                      className="max-w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 space-x-3">
          {ImageList.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === selectedIndex
                  ? 'w-8 bg-white'
                  : 'w-3 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )

}