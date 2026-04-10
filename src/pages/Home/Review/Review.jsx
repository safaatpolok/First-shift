import React, { useState } from 'react';

// ১. রিভিউ ডাটা (Review Data)
const reviewsData = [
  {
    id: 1,
    name: "Sabbir Ahmed",
    role: "Merchant",
    image: "https://i.pravatar.cc/150?u=sabbir",
    comment: "First-Shift is the fastest delivery service I've ever used. Their tracking system is incredibly accurate!",
    rating: 5
  },
  {
    id: 2,
    name: "Rifat Hasan",
    role: "Online Shop Owner",
    image: "https://i.pravatar.cc/150?u=rifat",
    comment: "The 24/7 support team is a lifesaver. Whenever I have an issue, they solve it within minutes. Highly recommended!",
    rating: 4
  },
  {
    id: 3,
    name: "Nusrat Jahan",
    role: "Regular Customer",
    image: "https://i.pravatar.cc/150?u=nusrat",
    comment: "Safe and secure delivery every time. I never have to worry about my fragile items getting damaged.",
    rating: 5
  },
  {
    id: 4,
    name: "Ariful Islam",
    role: "Business Owner",
    image: "https://i.pravatar.cc/150?u=arif",
    comment: "Their pricing is very competitive compared to others. Perfect for small businesses looking to scale.",
    rating: 4
  },
  {
    id: 5,
    name: "Tanvir Rahman",
    role: "Tech Enthusiast",
    image: "https://i.pravatar.cc/150?u=tanvir",
    comment: "User interface is very friendly. Placing an order takes only a few clicks. Great job on the web app!",
    rating: 5
  }
];

// ২. মেইন রিভিউ কম্পোনেন্ট (Review Component)
const Review = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 3; // প্রতি পেজে ৩টি করে রিভিউ দেখাবে

  // পেজিনেশন লজিক
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = reviewsData.slice(indexOfFirstReview, indexOfLastReview);

  // পেজ পরিবর্তনের ফাংশন
  const totalPages = Math.ceil(reviewsData.length / reviewsPerPage);

  return (
    <section className="py-20 bg-slate-50 px-4 overflow-hidden">
      {/* হেডার সেকশন */}
      <div className="text-center mb-16" data-aos="fade-down">
        <h4 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">Testimonials</h4>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">What Our Clients Say</h2>
        <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
      </div>

      {/* রিভিউ কার্ড গ্রিড */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {currentReviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            data-aos="zoom-in-up"
          >
            {/* রেটিং স্টার */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-xl ${i < rev.rating ? 'text-orange-400' : 'text-slate-200'}`}>
                  ★
                </span>
              ))}
            </div>

            {/* কমেন্ট */}
            <p className="text-slate-600 italic mb-8 leading-relaxed text-lg relative">
              <span className="text-4xl text-primary/20 absolute -top-4 -left-2">“</span>
              {rev.comment}
            </p>

            {/* ইউজার প্রোফাইল */}
            <div className="flex items-center gap-4 mt-auto">
              <div className="avatar">
                <div className="w-14 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img src={rev.image} alt={rev.name} />
                </div>
              </div>
              <div>
                <h5 className="font-bold text-slate-900 text-lg">{rev.name}</h5>
                <p className="text-sm text-primary font-medium">{rev.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* পেজিনেশন বাটন (DaisyUI Style) */}
      <div className="flex justify-center items-center gap-4 mt-8" data-aos="fade-up">
        <div className="join">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`join-item btn btn-md px-6 ${currentPage === index + 1 ? 'btn-primary' : 'btn-outline border-slate-300'}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Review;