import React from 'react';
import logo1 from '../../../assets/logo.png';
const Logo = () => {
  return (
    <div className='flex items-end'>
      <img className='mb-2' src={logo1} alt="" />
      <p className='text-3xl -ml-2 font-extrabold'>ProFast</p>
    </div>
  );
};

export default Logo;