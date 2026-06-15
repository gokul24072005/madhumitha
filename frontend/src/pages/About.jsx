import React from 'react';
import { ShieldCheck, Heart, Leaf } from 'lucide-react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-16 animate-fade-in">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6">About FarmFresh</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          We are on a mission to revolutionize the food supply chain by connecting farmers directly with conscious consumers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="card p-8 text-center border-t-4 border-primary-500">
          <Leaf className="w-12 h-12 text-primary-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">Fresh & Organic</h3>
          <p className="text-gray-600 dark:text-gray-400">We guarantee that all produce listed on our platform is sourced fresh and organically grown without harmful chemicals.</p>
        </div>
        
        <div className="card p-8 text-center border-t-4 border-blue-500">
          <ShieldCheck className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">Transparent Sourcing</h3>
          <p className="text-gray-600 dark:text-gray-400">With farmer voice notes and comprehensive nutrition dashboards, you know exactly what you're eating and where it came from.</p>
        </div>
        
        <div className="card p-8 text-center border-t-4 border-pink-500">
          <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">Fair Trade</h3>
          <p className="text-gray-600 dark:text-gray-400">By cutting out the middlemen, farmers earn what they deserve, and you pay a fair price for premium quality food.</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="h-64 lg:h-auto">
            <img src="https://images.unsplash.com/photo-1595855767220-43aeb29a259c?w=800&auto=format&fit=crop" alt="Farm field" className="w-full h-full object-cover" />
          </div>
          <div className="p-10 lg:p-16 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              FarmFresh started in 2026 when a group of tech enthusiasts and local farmers realized the disconnect between the food we eat and the people who grow it. 
              We noticed that grocery store produce lacks the freshness and transparency that modern consumers demand.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Today, our platform hosts hundreds of local farmers who use our unique features like Voice Notes to share their passion for agriculture directly with you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
