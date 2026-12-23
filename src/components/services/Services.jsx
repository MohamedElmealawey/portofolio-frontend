import React from 'react';
import { FiCode, FiLayout, FiServer, FiDatabase, FiSmartphone, FiCloud } from 'react-icons/fi';

const services = [
  {
    icon: FiCode,
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces with React, Next.js, and modern CSS frameworks.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: FiServer,
    title: "Backend Development",
    description: "Creating scalable server-side applications with Node.js, Express, and RESTful APIs.",
    color: "from-teal-500 to-green-500"
  },
  {
    icon: FiDatabase,
    title: "Database Design",
    description: "Designing efficient database schemas with MongoDB, PostgreSQL, and Firebase.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: FiLayout,
    title: "UI/UX Implementation",
    description: "Translating designs into pixel-perfect, accessible web applications.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: FiSmartphone,
    title: "Responsive Design",
    description: "Ensuring seamless experiences across all devices and screen sizes.",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: FiCloud,
    title: "Cloud Deployment",
    description: "Deploying and managing applications on AWS, Vercel, and Netlify.",
    color: "from-amber-500 to-orange-500"
  }
];

const Services = () => {
  return (
    <section id="services" className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-8">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-teal-500/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-400">What I do</span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">MY SERVICES</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-teal-400 to-indigo-400" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description, color }, index) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-teal-400/50 hover:bg-white/10"
            >
              <span className="absolute right-5 top-3 text-5xl font-extrabold text-white/5 transition group-hover:text-teal-400/15">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${color} shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}>
                <Icon className="text-2xl text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-teal-300">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
