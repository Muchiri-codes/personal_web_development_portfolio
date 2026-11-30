
"use client";

import React, { ComponentProps, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Github,
  Linkedin,
  Twitter,
  ArrowUp,
  Mail,
} from "lucide-react";

export type FormSubmitHandler = NonNullable<
  React.ComponentProps<"form">["onSubmit"]
>;



export const Footer = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

//NonNullable prevents undefined and null from the onSubmit prop
const handleRegister: FormSubmitHandler = async(event) =>{
  // console.log(event)
  event.preventDefault()
  console.log("Form submitted!")
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          //JSON.stringify() converts a js object into a JSON string.
          body: JSON.stringify({
            username,       //username: username,
            email,          //email:email
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Registration failed. Check your information."
        );
      }

      setMessage(`Welcome ${data.username}! Registration successful.`);

      setUsername("");
      setEmail("");

      console.log("Registered user:", data);

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );

      console.error("Registration error:", error);

    } finally {
      setLoading(false);
    }
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 pt-20 pb-10 relative overflow-hidden">

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">

          {/* LEFT: Stay Connected */}
          <div className="space-y-6 border border-white/10 rounded-3xl">

            <h4 className="text-yellow-500 font-bold uppercase tracking-widest text-xs p-5">
              Stay Connected
            </h4>

            <div className="relative w-full justify-between group">

              <h2 className="font-bold text-md px-5 text-gray-400 mb-6">
                Be sure to join our developers team. Send us your name and email address.
              </h2>

              <form
                onSubmit={handleRegister}
                className="px-5 py-2 md:p-7 flex-1 ml-2 rounded-[2.5rem] bg-white/5 border border-white/5 backdrop-blur-sm space-y-5 max-w-md mx-auto"
              >

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Your name"
                  required
                  minLength={3}
                  className="w-full bg-white/5 border border-gray-500/40 rounded-2xl px-6 py-4 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-emerald-500/50 transition-all"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full bg-white/5 border border-gray-500/40 rounded-2xl px-6 py-4 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-emerald-500/50 transition-all"
                />

                <div className="flex justify-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-3 bg-emerald-500 text-black rounded-xl text-xl font-bold hover:bg-emerald-400 transition-colors active:scale-[0.98] disabled:opacity-50"
                  >
                    {loading ? "Joining..." : "Join"}
                  </button>
                </div>

                {message && (
                  <p className="text-sm text-center text-emerald-500">
                    {message}
                  </p>
                )}

              </form>
            </div>

            <p className="text-[10px] text-gray-600 uppercase font-bold tracking-widest flex items-center gap-2 p-3">
              <Mail className="w-3 h-3" />
              No spam, just pure updates.
            </p>
          </div>

          {/* Text + Socials */}
          <div className="space-y-6 flex flex-col justify-center">

            <Link href="#home" className="flex items-center gap-3 group">
              <Image
                src="/logo.webp"
                alt="Logo"
                width={45}
                height={45}
                loading="lazy"
                className="rounded-full border border-emerald-500/20 group-hover:border-emerald-500/50 transition-colors"
              />

              <span className="font-black text-green-700 tracking-tighter text-xl">
                DEV<span className="text-emerald-500">.</span>DESIGN
              </span>
            </Link>

            <p className="text-gray-500 max-w-sm leading-relaxed">
              A multidisciplinary developer and designer focused on crafting high-performance
              digital experiences with a touch of emerald precision.
            </p>

            <div className="flex gap-4">
              {[
                { Icon: Github, href: "https://github.com/Muchiri-codes" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/john-muchiri-3ba55724b/" },
                { Icon: Twitter, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-emerald-500 hover:border-emerald-500/30 transition-all"
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mb-16">
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">
            Navigation
          </h4>

          <ul className="flex flex-wrap gap-6 text-gray-500 text-sm">
            <li><Link href="#home">Home</Link></li>
            <li><Link href="#about">About</Link></li>
            <li><Link href="#services">Services</Link></li>
            <li><Link href="#skills">Skills</Link></li>
            <li><Link href="#contact">Contact</Link></li>
          </ul>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-gray-600 text-xs font-medium flex items-center gap-2">
            © {new Date().getFullYear()} All rights reserved. Designed by
            <Link href="https://www.linkedin.com/in/john-muchiri-3ba55724b/">
              <span className="text-orange-600">muchiri</span>
            </Link>
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest group"
          >
            Scroll to top

            <div className="p-2 rounded-full border border-white/10 group-hover:border-emerald-500/50 transition-colors">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>

        </div>
      </div>
    </footer>
  );
};


