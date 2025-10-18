
import React from 'react';

const Hero: React.FC = () => {

  const handleViewWorkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative bg-white py-20 md:py-32">
       <div className="absolute inset-0 bg-grid-slate-200/[0.2] [mask-image:linear-gradient(to_bottom,white_10%,transparent_100%)]"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          Charan Sai Kondilla
        </h1>
        <p className="mt-4 text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
          Innovating with AI & Digital Solutions
        </p>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
          I build intelligent automation systems and digital experiences that empower businesses. From advanced AI chatbots to comprehensive social media strategies, I'm here to elevate your digital presence.
        </p>
        <a
          href="#projects"
          onClick={handleViewWorkClick}
          className="mt-8 inline-block bg-slate-900 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-slate-800 transform hover:-translate-y-1 transition-all duration-300 animate-pulse hover:animate-none cursor-pointer"
        >
          View My Work
        </a>
      </div>
    </section>
  );
};

export default Hero;
