import React from 'react';
import location from '../../../assets/location-merchant.png';
const Bemerchant = () => {
  return (
    <div data-aos="zoom-in-up" className="bg-no-repeat bg-[url('assets/be-a-merchant-bg.png')] bg-[#03373D] rounded-4xl p-20 ">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <img
          src={location}
          className="max-w-sm rounded-lg shadow-2xl"
        />
        <div className='text-white'>
          <h1 className="text-5xl font-bold ">Box Office News!</h1>
          <p className="py-6 ">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
            quasi. In deleniti eaque aut repudiandae et a id nisi.
          </p>
          <button className="btn btn-primary rounded-full">Become a Meachant</button>
          <button className="btn btn-primary btn-outline ms-4 rounded-full">Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default Bemerchant;