
import React from 'react';
import WhatsappIcon from './icons/WhatsappIcon';
import PhoneIcon from './icons/PhoneIcon';
import EmailIcon from './icons/EmailIcon';

interface ContactInfoProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}

const ContactInfo: React.FC<ContactInfoProps> = ({ icon, label, value, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="text-blue-500">
            {icon}
        </div>
        <div>
            <p className="text-sm font-semibold text-slate-500">{label}</p>
            <p className="text-lg text-slate-800 font-medium">{value}</p>
        </div>
    </a>
);

const Contact: React.FC = () => {
    const contacts = [
        {
            icon: <WhatsappIcon />,
            label: "WhatsApp",
            value: "+91 79955 97570",
            href: "https://wa.me/917995597570",
        },
        {
            icon: <PhoneIcon />,
            label: "Phone",
            value: "+91 79955 97570",
            href: "tel:+917995597570",
        },
        {
            icon: <EmailIcon />,
            label: "Email",
            value: "charansaikondilla@gmail.com",
            href: "mailto:charansaikondilla@gmail.com",
        },
    ];

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Let's Connect</h2>
          <p className="mt-4 text-lg text-slate-600">
            Have a project in mind or want to learn more? Reach out!
          </p>
        </div>
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-1 gap-6">
            {contacts.map((contact, index) => (
                <ContactInfo key={index} {...contact} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
