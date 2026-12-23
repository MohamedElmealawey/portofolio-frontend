import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiExternalLink, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import axios from 'axios';
import { PortfolioContext } from '../../context/PortfolioContext';

const filters = [
  { value: 'all', label: 'ALL' },
  { value: 'fullstack', label: 'FULL STACK' },
  { value: 'frontend', label: 'FRONT END' },
  { value: 'backend', label: 'BACK END' },
];

const itemsPerPage = 6;

const pageButton =
  'flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-30';

const Portfolio = () => {
  const { BACKEND_URL } = useContext(PortfolioContext);
  const [allItems, setAllItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [currPage, setCurrPage] = useState(1);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const getWorkData = async () => {
      setStatus('loading');
      try {
        const response = await axios.get(`${BACKEND_URL}/api/work/getall`);
        setAllItems(response.data.allWork || []);
        setStatus('done');
      } catch (error) {
        console.error('Error fetching work data:', error);
        setStatus('error');
      }
    };
    getWorkData();
  }, [BACKEND_URL]);

  const items = activeFilter === 'all' ? allItems : allItems.filter((item) => item.category === activeFilter);
  const totalPages = Math.ceil(items.length / itemsPerPage);
  const pageItems = items.slice((currPage - 1) * itemsPerPage, currPage * itemsPerPage);

  const filterItem = (category) => {
    setActiveFilter(category);
    setCurrPage(1);
  };

  const message =
    status === 'loading' ? 'Loading projects...'
    : status === 'error' ? "Couldn't load projects. Please try again later."
    : items.length === 0 ? 'No projects in this category yet.'
    : null;

  return (
    <section id="portfolio" className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-8">
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-teal-500/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-400">Portfolio</span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">RECENT PROJECTS</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-teal-400 to-indigo-400" />
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => filterItem(filter.value)}
              className={`cursor-pointer rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wider transition ${
                activeFilter === filter.value
                  ? 'border-teal-400 bg-teal-400 text-slate-950 shadow-lg shadow-teal-500/25'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:border-teal-400/50 hover:text-teal-300'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {message ? (
          <p className="py-16 text-center text-slate-400">{message}</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((item) => (
              <article
                key={item._id}
                className="group relative h-72 overflow-hidden rounded-3xl border border-white/10 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-teal-400/50"
              >
                <img
                  src={item.images?.[0]?.url}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div className="min-w-0">
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">{item.category}</span>
                    <h3 className="mt-1 truncate text-lg font-bold text-white">{item.title}</h3>
                  </div>
                  {/* the link covers the whole card, so it works on touch screens */}
                  <Link
                    to={`/projectDetails/${item._id}`}
                    aria-label={`View ${item.title}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition after:absolute after:inset-0 group-hover:bg-teal-400 group-hover:text-slate-950"
                  >
                    <FiExternalLink />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button type="button" aria-label="Previous page" disabled={currPage === 1} onClick={() => setCurrPage((p) => p - 1)} className={`${pageButton} text-white hover:border-teal-400`}>
              <FiArrowLeft />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrPage(page)}
                className={`${pageButton} ${currPage === page ? 'bg-teal-400 text-slate-950' : 'bg-white/5 text-slate-300 hover:text-teal-300'}`}
              >
                {page}
              </button>
            ))}
            <button type="button" aria-label="Next page" disabled={currPage === totalPages} onClick={() => setCurrPage((p) => p + 1)} className={`${pageButton} text-white hover:border-teal-400`}>
              <FiArrowRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
