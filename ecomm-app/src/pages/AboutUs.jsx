import { useState } from "react";

export default function AboutUs() {
    const pillars = [
        {
            number: "01",
            title: "Innovation First",
            description: 
                "From next-generation smartphones to modern everyday wear, we curate tomorrow’s trends so you can experience them today."
        },
        {
            number: "02",
            title: "Built for Everyone",
            description:
                "With dedicated collections across Men, Women, Kids, and Electronics, our catalog is designed to fit every routine and ambition.",
        },
        {
            number: "03",
            title: "Seamless Experience",
            description:
                "Clean design, fast discovery, and customer-first support make finding what you love simple from start to finish.",
        },
    ];
    return (
        <div className="min-h-screen bg-slate-50/50 text-gray-900">
            <div className="bg-gradient-to-l from-cyan-800 to-cyan-500">
                <div className="max-w-6xl mx-auto p-5">
                    <h1 className="text-4xl font-extrabold tracking-tight">About E-SHOP.</h1>
                    <p className="mt-3 text-base">Bringing inspiration, everyday style, and tomorrow's flagship technology into one seamless destination.</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
                <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm p-8 md:p-10">
                    <span className="font-bold text-xs uppercase tracking-widest text-cyan-700 block mb-3">
                        OUR MISSION
                    </span>
                    <h1 className="text-2xl md:text-4xl font-extrabold leading-tight text-gray-950 mb-3">
                        To bring innovation, everyday style, and cutting-edge essentials to everyone.
                    </h1>
                    <p className="text-gray-500 italic text-sm md:text-base">
                        *if you live, move, and create, you're in the right place
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 mb-5">
                <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm p-8 md:p-10">
                    <span className="font-bold text-lg text-gray-950">
                        What Drives Us
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                        {pillars.map((item) => (
                        <div key={item.number} className="bg-slate-100/80 rounded-2xl p-6 flex flex-col justify-between">
                            <div>
                                <span className="font-extrabold font-xs text-cyan-700 block mb-2 ">
                                    {item.number}
                                </span>
                                <h4 className="font-bold text-base text-gray-900 mb-2">
                                    {item.title}
                                </h4>
                                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                         ))}
                    </div>
                </div>
            </div>
        </div>
    )
};