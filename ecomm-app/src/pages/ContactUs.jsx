import { useState } from "react";

// Reusable right-side info card component
const InfoCard = ({ title, subtitle, leftIcon, rightIcon }) => (
  <div className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center justify-between shadow-sm">
    <div className="flex items-center gap-4">
      <div className="text-[#c06c5c] shrink-0">{leftIcon}</div>
      <div>
        <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
        <p className="text-gray-600 text-sm mt-0.5">{subtitle}</p>
      </div>
    </div>
    {rightIcon && <div className="text-[#0c4a60] shrink-0">{rightIcon}</div>}
  </div>
);

export default function ContactUs(){
    const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    orderID: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent!');
  };

    return (
        <div className="min-h-screen font-sans">
            <div className="bg-gradient-to-l from-cyan-800 to-cyan-500">
                <div className="max-w-6xl mx-auto p-5">
                    <h1 className="text-4xl font-extrabold tracking-tight">Get in Touch.</h1>
                    <p className="mt-3 text-base">Have questions about your order, sizing, or returns? Our team is here to help.</p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg-grid-cols-12 gap-8 items-start">
                    {/* Left Column: Contact Form (7 cols) */}
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-7 bg-white rounded-3xl p-7 shadow-md border border-gray-100 space-y-4"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                                className="w-full bg-[#eef3f6] text-gray-800 placeholder-gray-500 text-sm rounded-full px-5 py-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0c5670]"
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-[#eef3f6] text-gray-800 placeholder-gray-500 text-sm rounded-full px-5 py-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0c5670]"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="orderID"
                                placeholder="Order ID (Last 7 Character) (Optional)"
                                value={formData.orderNumber}
                                onChange={handleChange}
                                className="w-full bg-[#eef3f6] text-gray-800 placeholder-gray-500 text-sm rounded-full px-5 py-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0c5670]"
                            />
                            <div className="relative">
                                <select
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full appearance-none bg-[#eef3f6] text-gray-600 text-sm rounded-full px-5 py-3 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0c5670]"
                                >
                                    <option value="" disabled>Subject</option>
                                    <option value="order">Order Inquiry</option>
                                    <option value="sizing">Sizing & Fit</option>
                                    <option value="returns">Returns & Exchanges</option>
                                    <option value="other">Other</option>
                                </select>
                                <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                                ▼
                                </span>
                            </div>
                        </div>

                        <textarea
                            name="message"
                            rows="5"
                            placeholder="Message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="w-full bg-[#eef3f6] text-gray-800 placeholder-gray-500 text-sm rounded-2xl p-5 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0c5670]"
                        />

                        <button
                            type="submit"
                            className="w-full bg-[#094356] hover:bg-[#063140] text-white font-semibold text-sm py-3.5 rounded-full transition duration-200 cursor-pointer"
                            >
                            Send Message
                        </button>
                    </form>
                    {/* Right Column: Info Cards & Quick Links (5 cols) */}
                    <div className="lg:col-span-5 space-y-4">
                        <InfoCard
                            title="Customer Support"
                            subtitle="email@email.com, phone"
                            leftIcon={
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            }
                            rightIcon={
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            }
                        />

                        <InfoCard
                            title="Store Headquarters"
                            subtitle="123 Physical Address, City, JA 30014"
                            leftIcon={
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            }
                            rightIcon={
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                </svg>
                            }
                        />

                        <InfoCard
                            title="Support Hours"
                            subtitle="Monday: 3:00 - 8:00 AM"
                            leftIcon={
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                        }
                        />

                        {/* Bottom Action Buttons */}
                        <div className="grid grid-cols-2 gap-3 pt-1">
                            <button
                                type="button"
                                className="bg-white hover:bg-gray-50 text-gray-800 font-medium text-sm py-3 px-4 rounded-full border border-gray-300 shadow-sm transition cursor-pointer"
                            >
                            Track Order
                            </button>
                            <button
                                type="button"
                                className="bg-white hover:bg-gray-50 text-gray-800 font-medium text-sm py-3 px-4 rounded-full border border-gray-300 shadow-sm transition cursor-pointer"
                            >
                            Returns & Exchanges
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}