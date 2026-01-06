import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import logo from "@assets/YV_logo_1767681855047.png";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-16">
      <div className="container px-6 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div className="flex items-center gap-4">
            <img 
              src={logo} 
              alt="YV Logo" 
              className="w-12 h-12 object-contain rounded-sm grayscale hover:grayscale-0 transition-all duration-500"
            />
            <div>
              <h2 className="text-xl font-bold font-heading text-white tracking-tighter">
                YUVI VENTURES
              </h2>
              <p className="text-gray-500 text-sm max-w-xs">
                Where vision becomes legacy.
              </p>
            </div>
          </div>
          
          <div className="flex gap-6 mt-6 md:mt-0">
            <a 
              href="https://www.instagram.com/yuviventure?igsh=dDc3MHplMGRxY3Jw" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-primary transition-all duration-300 p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 hover:border-primary/50 shadow-lg hover:shadow-primary/20 scale-110 hover:scale-125"
              data-testid="link-instagram"
            >
              <Instagram size={24} strokeWidth={2.5} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12">
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
              <li>
                <Link href="/careers" className="hover:text-primary transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Divisions</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Yuvi Marketing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Yuvi Vita</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>yuviventure@gmail.com</li>
              <li>+91 7709812895</li>
              <li>Nagpur , Maharashtra (440026)</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
          © {new Date().getFullYear()} Yuvi Ventures. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
