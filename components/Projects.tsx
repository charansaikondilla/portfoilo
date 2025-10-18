
import React from 'react';
import ExternalLinkIcon from './icons/ExternalLinkIcon';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Featured Projects</h2>
          <p className="mt-4 text-lg text-slate-600">Here's a glimpse of what I've been working on.</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="group relative bg-slate-50 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row items-center">
             <div className="w-full md:w-1/2 h-64 md:h-auto">
                 <img
                    src="/images/food-app-menu.png"
                    alt="Digital Food App Menu"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                 />
             </div>
             <div className="w-full md:w-1/2 p-8 md:p-12">
                 <h3 className="text-2xl font-bold text-slate-900 mb-3">Digital Food App & Menu Card</h3>
                 <p className="text-slate-600 mb-6">
                     An interactive and visually appealing digital menu solution for modern restaurants, designed to enhance the customer experience and streamline ordering.
                 </p>
                 <a
                    href="https://charansaikondilla.github.io/food2/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 py-2 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                 >
                    View Project
                    <span className="ml-2"><ExternalLinkIcon /></span>
                 </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
