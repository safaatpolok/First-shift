import React from "react";
// Change this line back to default import

import MarqueeImport from "react-fast-marquee";

import amazon from "../../../assets/brands/amazon.png";
import casio from "../../../assets/brands/casio.png";
import moonstar from "../../../assets/brands/moonstar.png";
import start from "../../../assets/brands/start.png";
import randstad from "../../../assets/brands/randstad.png";

// IMPORTANT: Only use this if you renamed the file to remove the space!
// If you haven't renamed it yet, keep this line commented out.
import people from "../../../assets/brands/start-people-1.png";


const Marquee = MarqueeImport.default;

const logos = [amazon, casio, moonstar, start, randstad, people];
const ClientLogoSidebar = () => {

  return (
    <section className="py-12 bg-white">
      <h2 className="text-center text-2xl  text-primary font-bold mb-6">Our Clients</h2>
      <Marquee gradient={false} speed={60} pauseOnHover={true}>
        {logos.map((logo, i) => (
          <div key={i} className="flex items-center mx-[100px]">
            <img
              src={logo}
              alt={`Client ${i + 1}`}
              className="h-6 w-auto object-contain"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default ClientLogoSidebar;