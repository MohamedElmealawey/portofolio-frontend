import React from 'react';
import { FiCode, FiCpu, FiDatabase, FiLayout, FiServer, FiTrendingUp } from 'react-icons/fi';

const skills = [
  { name: 'Html', level: 97, icon: FiCode },
  { name: 'Css', level: 98, icon: FiLayout },
  { name: 'JavaScript', level: 92, icon: FiCode },
  { name: 'React', level: 95, icon: FiLayout },
  { name: 'Node.js', level: 92, icon: FiServer },
  { name: 'MongoDB', level: 90, icon: FiDatabase },
  { name: 'TypeScript', level: 94, icon: FiCode },
  { name: 'Express.js', level: 88, icon: FiServer },
  { name: 'Postman', level: 96, icon: FiServer },
  { name: 'Tailwind CSS', level: 85, icon: FiLayout },
  { name: 'Redux', level: 87, icon: FiCpu },
  { name: 'Git/GitHub', level: 88, icon: FiCode },
];

const skillCategories = [
  { name: 'Frontend', color: 'from-blue-500 to-cyan-500', value: 92 },
  { name: 'Backend', color: 'from-teal-500 to-emerald-500', value: 88 },
  { name: 'Database', color: 'from-orange-500 to-amber-500', value: 90 },
];

const stats = [
  { value: '1+', label: 'Years Exp' },
  { value: '20+', label: 'Projects' },
  { value: '5+', label: 'Clients' },
  { value: '100%', label: 'Satisfaction' },
];

const card = 'rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-7 backdrop-blur';
const heading = 'mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-teal-300';

const Resume = () => {
  return (
    <section id="resume" className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-8">
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-indigo-500/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-teal-400">
            <FiTrendingUp /> MERN Stack Specialist
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Technical Expertise</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-teal-400 to-indigo-400" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className={`${card} lg:col-span-7`}>
            <h3 className={heading}>
              <FiCode /> Core Competencies
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {skills.map(({ name, level, icon: Icon }) => (
                <div key={name} className="rounded-2xl border border-white/10 bg-slate-900/60 p-3 transition hover:-translate-y-0.5 hover:border-teal-400/50">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-medium text-slate-200">
                      <Icon className="text-teal-400" />
                      {name}
                    </span>
                    <span className="text-xs text-teal-300">{level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400" style={{ width: `${level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className={card}>
              <h3 className={heading}>
                <FiCpu /> Stack Performance
              </h3>
              <div className="space-y-4">
                {skillCategories.map((cat) => (
                  <div key={cat.name}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-300">{cat.name}</span>
                      <span className="font-medium text-teal-300">{cat.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div className={`h-full rounded-full bg-gradient-to-r ${cat.color}`} style={{ width: `${cat.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid flex-1 grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className={`${card} flex flex-col items-center justify-center text-center`}>
                  <span className="text-3xl font-extrabold text-white">{stat.value}</span>
                  <span className="mt-1 text-xs uppercase tracking-wider text-slate-400">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
