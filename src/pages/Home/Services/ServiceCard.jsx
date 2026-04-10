import React from 'react';

const ServiceCard = ({ service }) => {
  const { icon: Icon, title, description } = service
  return (
    <div className="card bg-base-100 shadow-xl border border-base-200 hover:shadow-2xl transition-all duration-300 group">
      <div className="card-body items-center text-center">
        {/* Icon Container */}
        <div className="p-4 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-content transition-colors duration-300 mb-2">
          <Icon size={32} />
        </div>

        <h3 className="card-title text-xl font-bold">{title}</h3>
        <p className="text-base-content/70 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;