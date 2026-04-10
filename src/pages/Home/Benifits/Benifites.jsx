import React from 'react';
import trackImg from "../../../assets/live-tracking.png"; // আপনার ইমেজের পাথ দিন
import safeImg from "../../../assets/safe-delivery.png";
import supportImg from "../../../assets/service.png";

const Benifites = () => {
  const servicesData = [
    {
      title: "Live Parcel Tracking",
      desc: "Stay updated in real-time with our live parcel tracking feature. Monitor your shipment's journey easily.",
      img: trackImg
    },
    {
      title: "100% Safe Delivery",
      desc: "We ensure your parcels are handled with the utmost care and delivered securely to their destination.",
      img: safeImg
    },
    {
      title: "24/7 Call Center Support",
      desc: "Our dedicated support team is available around the clock to assist you with any questions.",
      img: supportImg
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 space-y-6">
      {servicesData.map((item, index) => (
        <div
          key={index}
          className="flex flex-col md:flex-row items-center bg-white rounded-2xl shadow-sm border border-gray-100 p-6 gap-8 hover:shadow-md transition-shadow"
          data-aos="fade-up" // যদি AOS ব্যবহার করেন
        >
          {/* Left Side: Logo/Image */}
          <div className="w-full md:w-1/4 flex justify-center border-r-0 md:border-r border-dashed border-gray-300 pr-0 md:pr-8">
            <img src={item.img} alt={item.title} className="w-40 h-auto object-contain" />
          </div>

          {/* Right Side: Details */}
          <div className="w-full md:w-2/3 text-center md:text-left">
            <h3 className="text-xl font-bold text-teal-900 mb-2">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Benifites;