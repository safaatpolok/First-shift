import React from 'react';
import {
  LuTruck,
  LuMap,
  LuPackageCheck,
  LuHandCoins,
  LuBuilding2,
  LuRefreshCw
} from 'react-icons/lu';
import ServiceCard from './ServiceCard';

const servicesData = [
  {
    title: "Express & Standard Delivery",
    description: "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours.",
    icon: LuTruck
  },
  {
    title: "Nationwide Delivery",
    description: "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    icon: LuMap
  },
  {
    title: "Fulfillment Solution",
    description: "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
    icon: LuPackageCheck
  },
  {
    title: "Cash on Home Delivery",
    description: "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    icon: LuHandCoins
  },
  {
    title: "Corporate Service",
    description: "Customized corporate services which includes warehouse and inventory management support and contract logistics.",
    icon: LuBuilding2
  },
  {
    title: "Parcel Return",
    description: "Through our reverse logistics facility we allow customers to return or exchange products with online business merchants.",
    icon: LuRefreshCw
  }
];

const Services = () => {
  return (
    <section className="py-16 px-4 bg-base-200/30">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-4 text-base-content">
            Our Services
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-base-content/80">
            Enjoy fast, reliable, and trusted delivery with real-time tracking and zero hassle.
            From personal packages to business shipments—we deliver on time, every time.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;