import React from "react";
import { Link } from "react-router-dom";
import { Layers, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cynbit-600 flex items-center justify-center text-white">
                <Layers className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Cynbit<span className="text-cynbit-500">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Architecting scalable AI automation, custom software platforms, and cloud systems engineered for enterprise optimism.
            </p>
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Cynbit Technologies. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-cynbit-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="/#services" className="hover:text-cynbit-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-cynbit-400 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <Link to="/planner" className="hover:text-cynbit-400 transition-colors">
                  Smart Project Planner
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Core Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Web Development</li>
              <li>AI &amp; Autonomous Agents</li>
              <li>Mobile Application Development</li>
              <li>SaaS Product Engineering</li>
              <li>Cloud Infrastructure &amp; DevOps</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact Cynbit
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cynbit-500 shrink-0 mt-0.5" />
                <span>Jaipur, Rajasthan, India (HQ Placeholder)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cynbit-500 shrink-0" />
                <a href="mailto:opportunities@cynbit.in" className="hover:text-white transition-colors">
                  opportunities@cynbit.in
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cynbit-500 shrink-0" />
                <span>+91 89479 62667 (Placeholder)</span>
              </li>
              <li className="pt-1">
                <a
                  href="https://www.cynbit.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-cynbit-400 hover:text-cynbit-300 font-medium"
                >
                  Visit Main Corporate Site <ArrowUpRight className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
