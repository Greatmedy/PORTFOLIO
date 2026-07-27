import React, { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Hello, my name is ${formData.name}.%0A${formData.message}`;
    window.open(`https://wa.me/2348132549682?text=${whatsappMessage}`, '_blank');
    setIsSubmitted(true);
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-[#0a0f0c] text-white py-16 md:py-24 px-4 relative">
      <div className="absolute inset-0 bg-linear-to-br from-green-500/5 via-transparent to-green-500/5 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-[#001f0e] px-6 py-2 rounded-full border border-green-500/30 mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="uppercase tracking-widest text-sm font-medium text-green-400">Get In Touch</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Let's Create <span className="text-green-400">Something Great</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Ready to bring your vision to life? I'm just a message away.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-2xl font-semibold mb-8 text-green-400">Contact Information</h3>
            
            <div className="space-y-6">
              <a href="https://wa.me/2348132549682" target="_blank" rel="noopener noreferrer"
                className="group flex items-start gap-4 p-6 bg-[#0f1c16] rounded-3xl border border-green-900/50 hover:border-green-500 transition-all hover:-translate-y-1 cursor-pointer">
                <FaWhatsapp className="text-green-400 text-3xl mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-sm text-gray-400">WhatsApp</p>
                  <p className="text-lg font-medium">+234 813 254 9682</p>
                </div>
              </a>

              <a href="mailto:jubril914@gmail.com" 
                className="group flex items-start gap-4 p-6 bg-[#0f1c16] rounded-3xl border border-green-900/50 hover:border-green-500 transition-all hover:-translate-y-1 cursor-pointer">
                <FaEnvelope className="text-green-400 text-3xl mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-lg font-medium">Jubril914@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-6 bg-[#0f1c16] rounded-3xl border border-green-900/50">
                <FaMapMarkerAlt className="text-green-400 text-3xl mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-lg font-medium">Lagos State, Nigeria</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-[#0a1f18] border border-green-900/50 rounded-3xl p-8 md:p-10">
              <h3 className="text-3xl font-semibold mb-8">Send Me a Message</h3>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500 rounded-2xl text-green-400 text-center">
                  Message sent! Redirecting to WhatsApp...
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required
                    className="bg-[#001a12] border border-green-900 focus:border-green-400 rounded-2xl px-5 py-4 outline-none text-white" placeholder="Your Name" />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required
                    className="bg-[#001a12] border border-green-900 focus:border-green-400 rounded-2xl px-5 py-4 outline-none text-white" placeholder="Email Address" />
                </div>

                <input type="text" name="subject" value={formData.subject} onChange={handleChange}
                  className="w-full bg-[#001a12] border border-green-900 focus:border-green-400 rounded-2xl px-5 py-4 outline-none text-white" placeholder="Subject" />

                <textarea name="message" value={formData.message} onChange={handleChange} required rows={6}
                  className="w-full bg-[#001a12] border border-green-900 focus:border-green-400 rounded-3xl px-5 py-4 outline-none text-white resize-y" placeholder="Tell me about your project..." />

                <button type="submit"
                  className="w-full bg-green-500 hover:bg-green-400 active:bg-green-600 text-black font-semibold py-5 rounded-2xl text-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-xl cursor-pointer">
                  Send Message via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;