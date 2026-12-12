"use client";

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import { SuccessRibbon } from './ui/successRibbon';
import { SiGithub, SiWhatsapp, SiGmail } from 'react-icons/si';
import { FiLinkedin } from 'react-icons/fi';


type FormSubmitHandler = NonNullable<React.ComponentProps<"form">["onSubmit"]>

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [showRibbon, setShowRibbon] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');


    const handleSubmit: FormSubmitHandler = async (event) => {
    event.preventDefault()
    setLoading(true)
    setErrorMessage("");

    console.log("API URL is:", process.env.NEXT_PUBLIC_API_URL);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("API URL is not configured. Check environment variables.");
      }

      const response = await fetch(`${apiUrl}/api/v1/requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server returned an invalid response (likely waking up or crashed).");
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(typeof data.detail === 'string' ? data.detail : 'Message not sent, kindly try again');
      }

      // Reset form on success
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setShowRibbon(true);
      setTimeout(() => setShowRibbon(false), 4000);

    } catch (error) {
      console.error("Request to server failed:", error);
      
      // Show the actual error message to help you debug
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setErrorMessage(message);
      
      setTimeout(() => setErrorMessage(""), 6000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative inset-0 bg-fixed bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: `url(https://raw.githubusercontent.com/Muchiri-codes/my-site-assets/main/contact_mobile.webp)` }}
    >
      <SuccessRibbon
        show={showRibbon}
        message="Message sent — I'll talk to you shortly!"
        onClose={() => {
          setShowRibbon(false);
        }}
      />
      {errorMessage && (
        <div className="fixed top-6 left-1/2 z-100 w-[90%] max-w-md -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex items-center gap-3 rounded-2xl border border-red-200 bg-white/95 px-5 py-4 shadow-xl backdrop-blur-md"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
              <span className="text-xl">!</span>
            </div>

            <div>
              <p className="font-semibold text-gray-900">
                Message not sent
              </p>
              <p className="text-sm text-gray-600">
                {errorMessage}
              </p>
            </div>
          </motion.div>
        </div>
      )}

      <div className="absolute inset-0 bg-slate-950/70" />

      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        id="contact"
        className="relative z-10 py-24"
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-emerald-500 font-bold tracking-widest uppercase text-xs">
                  Contact Me
                </h2>
                <h3 className="text-5xl font-black text-yellow-500 tracking-tighter">
                  Let’s build something <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-l from-emerald-400 to-green-600">
                    extraordinary.
                  </span>
                </h3>
                <p className="text-gray-300 text-lg max-w-sm drop-shadow-md">
                  Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to new opportunities.
                </p>
              </div>

              <div className="space-y-6 pt-4">
                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors backdrop-blur-sm">
                    <Mail className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">Email</p>
                    <p className="text-white font-medium">muchirijohn0018@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors backdrop-blur-sm">
                    <MapPin className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">LOCATION</p>
                    <p className="text-white font-medium">Remote || Nyeri, Kenya</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                {[SiGithub, FiLinkedin, SiWhatsapp, SiGmail].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-300 hover:text-emerald-500 hover:border-emerald-500/50 transition-all backdrop-blur-sm bg-white/5"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE: Form */}
            <div className="lg:col-span-7">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="p-4 md:p-8 rounded-[2.5rem] bg-white/10 border border-white/20 backdrop-blur-xl shadow-2xl space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-300 uppercase ml-1">Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="your name here..."
                      required
                      className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-emerald-500/50 transition-all backdrop-blur-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-300 uppercase ml-1">Email</label>
                    <input
                      value={email}
                      type="email"
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="john@example.com"
                      className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-emerald-500/50 transition-all backdrop-blur-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-300 uppercase ml-1">Subject</label>
                  <input
                    value={subject}
                    type="text"
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    placeholder="Project Inquiry"
                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-emerald-500/50 transition-all backdrop-blur-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-300 uppercase ml-1">Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    required
                    placeholder="Tell me about your project..."
                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-emerald-500/50 transition-all resize-none backdrop-blur-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full group bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black font-bold py-5 rounded-2xl transition-all flex items-center justify-center space-x-2 active:scale-[0.98]"
                >
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Contact;