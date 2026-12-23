import React, { useState, useEffect } from 'react';
import { FiHome, FiBriefcase, FiUser, FiGrid, FiMail, FiMenu, FiX } from 'react-icons/fi';

const navItems = [
    { id: 'home', icon: FiHome, label: 'HOME' },
    { id: 'services', icon: FiBriefcase, label: 'SERVICES' },
    { id: 'resume', icon: FiUser, label: 'RESUME' },
    { id: 'portfolio', icon: FiGrid, label: 'WORK' },
    { id: 'contact', icon: FiMail, label: 'CONTACT' },
];

const Sidebar = () => {
    const [toggle, setToggle] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            const position = window.scrollY + 100;

            for (const { id } of navItems) {
                const el = document.getElementById(id);
                if (el && position >= el.offsetTop && position < el.offsetTop + el.offsetHeight) {
                    setActiveSection(id);
                    break;
                }
            }
        };

        handleScroll(); // set the right state on page load
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6">
            <div className={`mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-white/10 pl-6 pr-2 backdrop-blur-xl transition-all duration-300 ${
                scrolled || toggle ? 'bg-slate-950/90 shadow-xl shadow-black/30' : 'bg-white/5'
            }`}>
                <a href="#home" className="text-2xl font-extrabold text-white">
                    MA<span className="text-teal-400">.</span>
                </a>

                <nav className="hidden lg:block">
                    <ul className="flex items-center gap-1">
                        {navItems.map(({ id, icon: Icon, label }) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition ${
                                        activeSection === id
                                            ? 'bg-teal-400/15 text-teal-300'
                                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    <Icon className="text-base" />
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <a href="#contact" className="hidden rounded-full bg-teal-400 px-6 py-3 text-xs font-bold text-slate-950 transition hover:bg-teal-300 lg:block">
                    LET'S TALK
                </a>

                <button
                    type="button"
                    onClick={() => setToggle(!toggle)}
                    aria-label={toggle ? 'Close menu' : 'Open menu'}
                    aria-expanded={toggle}
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-teal-300 lg:hidden"
                >
                    {toggle ? <FiX size={22} /> : <FiMenu size={22} />}
                </button>
            </div>

            <div className={`mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-6xl overflow-y-auto rounded-3xl border border-white/10 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl transition-all duration-300 lg:hidden ${
                toggle ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-4 opacity-0'
            }`}>
                <nav>
                    <ul className="space-y-1">
                        {navItems.map(({ id, icon: Icon, label }) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    onClick={() => setToggle(false)}
                                    className={`flex items-center gap-4 rounded-2xl px-4 py-3 text-sm font-semibold tracking-wider transition ${
                                        activeSection === id ? 'bg-teal-400/15 text-teal-300' : 'text-slate-300 hover:bg-white/5'
                                    }`}
                                >
                                    <Icon className="text-lg" />
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <a href="#contact" onClick={() => setToggle(false)} className="mt-4 flex justify-center rounded-full bg-teal-400 py-3 text-sm font-bold text-slate-950">
                    LET'S TALK
                </a>
            </div>
        </header>
    );
};

export default Sidebar;
