import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const ContactUsSection = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm('service_dhn32t8', 'template_bf4cwgj', form.current, {
        publicKey: 'lOmILtc-bweNpJg85',
      })
      .then(
        () => {
          alert('✅ Message Sent Successfully!');
          form.current.reset();
          setLoading(false);
        },
        (error) => {
          alert('❌ Failed to send message. Try again later.');
          console.error(error);
          setLoading(false);
        }
      );
  };

  return (
    <section className="bg-[#03040C] text-white py-20 px-6 md:px-20">
      <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row gap-12">
        
        {/* Left Side */}
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Get in <span className="text-blue-400">Touch</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl">
            Have a project or idea you want to discuss? We'd love to hear from you!
          </p>

          <div className="space-y-4 text-gray-200 text-lg">
            <p><span className="font-semibold">Email:</span> contact@NFI.com</p>
            <p><span className="font-semibold">Phone:</span> +237 672 320 608</p>
            <p><span className="font-semibold">Address:</span> ENS Street, Bambili, Bamenda</p>
          </div>

          <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg border border-blue-500">
            <iframe
              title="Home of Innovation Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.123456!2d10.123456!3d5.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1050abcdef12345%3A0xabcdef1234567890!2sENS%20Street%2C%20Bambili!5e0!3m2!1sen!2scm!4v1698512345678!5m2!1sen!2scm"
              width="100%"
              height="100%"
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex-1">
          <form
            ref={form}
            onSubmit={sendEmail}
            className="bg-[#0D0D0F] p-8 rounded-2xl shadow-lg space-y-6"
          >
            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Name
              </label>
              <input
                name="user_name"
                type="text"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 rounded-lg bg-[#011E5F]/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Email
              </label>
              <input
                name="user_email"
                type="email"
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 rounded-lg bg-[#011E5F]/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Message
              </label>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                className="w-full px-4 py-3 rounded-lg bg-[#011E5F]/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-6 rounded-full font-semibold shadow-md transition duration-300 
                ${loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'}
              `}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUsSection;
