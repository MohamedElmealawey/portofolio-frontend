import { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiArrowRight, FiDownload, FiFacebook, FiX, FiEye } from 'react-icons/fi';
import Me from "../../assets/potofolio.png";

const CV_ID = '1CuFMW27Tl8WDaHmcGhPehPyEBmKOWgU4';

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/MohamedElmealawey', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/mohamedelmealawey', label: 'LinkedIn' },
  { icon: FiFacebook, href: 'https://www.facebook.com/mohamed.awad.212132', label: 'Facebook' },
];

const stats = [
  { value: '1+', label: 'Years' },
  { value: '15+', label: 'Projects' },
  { value: '20+', label: 'Repo' },
];

const CVModal = ({ onClose }) => {
  useEffect(() => {
    const handleKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div onClick={onClose} className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-3 sm:p-6 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="flex h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <h3 className="text-lg font-semibold text-white">My CV</h3>
          <div className="flex items-center gap-2">
            <a
              href={`https://drive.google.com/uc?export=download&id=${CV_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-teal-400 px-3 py-1.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            >
              <FiDownload /> Download
            </a>
            <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white">
              <FiX size={20} />
            </button>
          </div>
        </div>
        <iframe src={`https://drive.google.com/file/d/${CV_ID}/preview`} title="CV Viewer" className="w-full flex-1 border-0 bg-white" />
        <p className="py-2 text-center text-xs text-slate-400">PDF hosted on Google Drive</p>
      </div>
    </div>
  );
};

const Home = () => {
  const [showCVModal, setShowCVModal] = useState(false);

  return (
    <section id="home" className="relative flex min-h-dvh items-center overflow-hidden bg-slate-950 px-5 py-24 sm:px-8">
      {showCVModal && <CVModal onClose={() => setShowCVModal(false)} />}

      {/* background glow and grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-teal-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-teal-400" />
            </span>
            <span className="text-xs font-semibold tracking-wider text-teal-300">AVAILABLE FOR FREELANCE</span>
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="text-teal-400">Dev /</span> Mohammed
            <span className="block bg-gradient-to-r from-teal-300 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Elmealawey
            </span>
          </h1>

          <p className="mt-4 font-mono text-base tracking-wide text-slate-300 sm:text-xl">
            MERN-STACK <span className="font-semibold text-teal-400">DEVELOPER</span>
          </p>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base lg:mx-0">
            Junior frontend developer building web apps with React, Node and MongoDB. Open to junior roles and freelance work.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#contact" className="group flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:bg-teal-300">
              HIRE ME
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#portfolio" className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-teal-400 hover:text-teal-300">
              VIEW WORK
            </a>
            <button type="button" onClick={() => setShowCVModal(true)} className="flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-300 transition hover:text-teal-300">
              <FiEye /> View CV
            </button>
          </div>

          <div className="mx-auto mt-10 grid max-w-sm grid-cols-3 gap-3 lg:mx-0">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 py-3 text-center backdrop-blur">
                <span className="block text-2xl font-bold text-white sm:text-3xl">{stat.value}</span>
                <span className="text-xs uppercase tracking-wider text-slate-400">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            <span className="text-xs font-medium tracking-[0.2em] text-slate-500">FOLLOW</span>
            <span className="h-px w-10 bg-teal-400/60" />
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-1 hover:border-teal-400 hover:bg-teal-400 hover:text-slate-950"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="group relative mx-auto w-full max-w-[260px] sm:max-w-sm">
            <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gradient-to-tr from-teal-400 to-indigo-500 opacity-60 transition duration-500 group-hover:rotate-6" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900">
              <img src={Me} alt="Mohammed Awaad Elmealawey" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur">
              <span className="block text-xl font-bold text-teal-400">1+</span>
              <span className="text-xs text-slate-300">Years Exp</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#services" aria-label="Scroll to services" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-widest text-slate-500 transition hover:text-teal-300 lg:block">
        Scroll ↓
      </a>
    </section>
  );
};

export default Home;
