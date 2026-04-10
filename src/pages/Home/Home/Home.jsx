import React from 'react';
import Banner from '../Banner/Banner';
import Services from '../Services/Services';
import ClientLogoSidebar from '../ClientLogoSidebar/ClientLogoSidebar';

import Benifites from '../Benifits/Benifites';
import Bemerchant from '../BeMerchant/Bemerchant';
import Review from '../Review/Review';


const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <Services></Services>
      <ClientLogoSidebar></ClientLogoSidebar>
      <Benifites></Benifites>
      <Bemerchant></Bemerchant>
      <Review></Review>
    </div>
  );
};

export default Home;