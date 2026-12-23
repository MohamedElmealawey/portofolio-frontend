import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';

const Notfound = () => {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-slate-950 px-5">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-teal-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-[120px]" />

      <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 px-6 py-12 text-center backdrop-blur">
        <h1 className="bg-gradient-to-r from-teal-300 via-cyan-300 to-indigo-400 bg-clip-text text-8xl font-extrabold text-transparent sm:text-9xl">
          404
        </h1>
        <h2 className="mt-4 text-2xl font-bold tracking-wide text-white sm:text-3xl">PAGE NOT FOUND</h2>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate-400 sm:text-base">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-400 px-7 py-3 text-sm font-bold tracking-wider text-slate-950 shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:bg-teal-300"
        >
          <FiHome />
          BACK TO HOME
        </Link>
      </div>
    </main>
  );
};

export default Notfound;
