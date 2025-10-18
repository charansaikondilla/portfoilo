
import React, { useState, useEffect } from 'react';
import ChatIcon from './icons/ChatIcon';

const FloatingContactButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const heroSection = document.getElementById('home');
      const contactSection = document.getElementById('contact');

      if (heroSection && contactSection) {
        const heroRect = heroSection.getBoundingClientRect();
        const contactRect = contactSection.getBoundingClientRect();
        
        // Show button after scrolling past the hero section.
        // Hide it when the contact section is getting close to the top of the viewport.
        const shouldBeVisible = heroRect.bottom < 100 && contactRect.top > 200;
        setIsVisible(shouldBeVisible);
      } else {
         // Fallback if elements aren't found
         setIsVisible(window.scrollY > 400);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility(); // Run on mount to check initial state

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);
  
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {isVisible && (
        <a
          href="#contact"
          onClick={handleContactClick}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full shadow-2xl hover:scale-105 transform transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer"
          aria-label="Contact Me"
        >
          <ChatIcon />
          <span>Contact Me</span>
        </a>
      )}
    </>
  );
};

export default FloatingContactButton;
