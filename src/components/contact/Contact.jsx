import React, { useContext, useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { PortfolioContext } from '../../context/PortfolioContext';
import axios from "axios";
import { toast } from 'react-toastify';

const contactInfo = [
  { icon: FiMail, label: 'EMAIL', value: 'mohamemd3waad@gmail.com',href: 'mailto:mohamedawadaliawad96@gmail.com' },
  { icon: FiPhone, label: 'PHONE', value: '+20 128 408 0103', href: 'tel:+201284080103' },
  { icon: FiMapPin, label: 'LOCATION', value: 'Cairo, Egypt', href: 'https://www.google.com/maps/place/Cairo,+Cairo+Governorate/@30.0596113,31.1760624,12z/data=!3m1!4b1!4m6!3m5!1s0x14583fa60b21beeb:0x79dfb296e8423bba!8m2!3d30.0444196!4d31.2357116!16zL20vMDF3MnY?entry=ttu&g_ep=EgoyMDI2MDUxNy4wIKXMDSoASAFQAw%3D%3D' },
];

const emptyForm = { name: '', email: '', subject: '', message: '' };

const inputStyle =
  'w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white placeholder-slate-500 transition focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/20';

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const { BACKEND_URL } = useContext(PortfolioContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactFormHandler = async (e) => {
    e.preventDefault();

    if (!Object.values(formData).every((field) => field.trim())) {
      toast.warn('Please fill out all fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${BACKEND_URL}/api/contact/createContact`, formData);
      setFormData(emptyForm);
      toast.success(response.data.message);
    } catch (error) {
      console.error('Error submitting form:', error.message);
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950 px-5 py-24 sm:px-8">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-teal-500/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-400">Contact</span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">GET IN TOUCH</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-teal-400 to-indigo-400" />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">Let's work together</h3>
            <p className="mt-4 leading-relaxed text-slate-400">
              Have a project in mind? I'd love to hear about it.
              Let's discuss how I can help bring your ideas to life.
            </p>

            <div className="mt-8 space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:-translate-y-1 hover:border-teal-400/50"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-400/10 text-teal-300 transition group-hover:bg-teal-400 group-hover:text-slate-950">
                    <Icon className="text-xl" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-semibold tracking-wider text-teal-400">{label}</span>
                    <p className="break-all font-medium text-slate-200">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={contactFormHandler} className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Your Name" aria-label="Your name" className={inputStyle} />
              <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Your Email" aria-label="Your email" className={inputStyle} />
            </div>
            <input name="subject" type="text" value={formData.subject} onChange={handleChange} placeholder="Subject" aria-label="Subject" className={inputStyle} />
            <textarea name="message" rows="5" value={formData.message} onChange={handleChange} placeholder="Your Message" aria-label="Your message" className={`${inputStyle} resize-none`} />

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-400 py-4 text-sm font-bold text-slate-950 transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Sending...' : (
                <>
                  <span>SEND MESSAGE</span>
                  <FiSend className="transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
