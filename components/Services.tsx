
import React from 'react';
import AutomationIcon from './icons/AutomationIcon';
import BotIcon from './icons/BotIcon';
import MenuIcon from './icons/MenuIcon';
import SocialIcon from './icons/SocialIcon';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-100">
    <div className="mb-4 inline-block p-3 rounded-full bg-gradient-to-br from-blue-100 to-purple-100">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600">{description}</p>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <AutomationIcon />,
      title: 'AI Automation',
      description: 'Streamline your business processes with custom AI-powered automation solutions.',
    },
    {
      icon: <BotIcon />,
      title: 'WhatsApp & Instagram Chatbots',
      description: 'Engage customers 24/7 with intelligent, automated chatbots on popular messaging platforms.',
    },
    {
      icon: <MenuIcon />,
      title: 'Digital Menu Cards',
      description: 'Modernize your restaurant with interactive, easy-to-update digital menus.',
    },
    {
      icon: <SocialIcon />,
      title: 'Social Media Management',
      description: 'Grow your online presence with strategic content and community management.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">My Offerings</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            A suite of services designed to leverage technology for business growth.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
