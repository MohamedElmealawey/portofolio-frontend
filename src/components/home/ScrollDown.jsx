import React from 'react';

const ScrollDown = () => {
  return (
    <a
      href="#services"
      aria-label="Scroll to services"
      className="group absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500 transition group-hover:text-teal-300">
        Scroll
      </span>
      <span className="flex h-10 w-6 justify-center rounded-full border-2 border-white/20 pt-2 transition group-hover:border-teal-400">
        <span className="h-2 w-1 animate-bounce rounded-full bg-teal-400" />
      </span>
    </a>
  );
};

export default ScrollDown;
