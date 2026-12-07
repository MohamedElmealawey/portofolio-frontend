import React from 'react';
import { FiCode, FiLayout, FiServer, FiDatabase, FiSmartphone, FiCloud } from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: FiCode,
      title: "Frontend Development",
      description: "Responsive React interfaces with React Router for navigation, Redux Toolkit or Zustand for state, Tailwind CSS for layout, and TypeScript where it fits.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      icon: FiServer,
      title: "Backend Development",
      description: "Node.js and Express REST APIs with JWT authentication, file uploads, and Socket.IO when the app needs to update in real time.",
      color: "from-teal-500 to-green-500"
    },
    {
      id: 3,
      icon: FiDatabase,
      title: "Database Design",
      description: "MongoDB data models with Mongoose, from user accounts and posts to orders and addresses.",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      icon: FiLayout,
      title: "UI/UX Implementation",
      description: "Turning designs into accessible components, with the loading, empty and error states handled.",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      icon: FiSmartphone,
      title: "Responsive Design",
      description: "Layouts that hold up from a small phone to a wide desktop, tested in the browser.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      icon: FiCloud,
      title: "Deployment",
      description: "Shipping React apps on Vercel and static sites on GitHub Pages, with Vite builds and environment configuration.",
      color: "from-amber-500 to-orange-500"
    }
  ];

  return (
    <section className="mt-10 flex items-center bg-slate-50" id="services">
      <div className="container-custom w-full">
        <h2 className="section-title">MY SERVICES</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id} 
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-teal-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;