import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import { Upload, Send, CheckCircle2 } from "lucide-react";

export default function Careers() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="container px-6 mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Join Yuvi Ventures</h1>
            <p className="text-gray-400">Where vision becomes legacy. Submit your details and resume to join our elite team.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden"
          >
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Application Received</h2>
                <p className="text-gray-400">Our recruitment team will review your profile and get back to you soon.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-primary hover:underline font-medium"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                      placeholder="John Doe"
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                      placeholder="john@example.com"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Position of Interest</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                    data-testid="select-position"
                  >
                    <option className="bg-background">Creative Designer</option>
                    <option className="bg-background">Digital Strategist</option>
                    <option className="bg-background">Brand Manager</option>
                    <option className="bg-background">Operations</option>
                    <option className="bg-background">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Resume / CV</label>
                  <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-primary/30 transition-colors cursor-pointer bg-white/[0.02] group">
                    <input type="file" className="hidden" id="resume-upload" required />
                    <label htmlFor="resume-upload" className="cursor-pointer">
                      <Upload className="w-10 h-10 text-gray-500 group-hover:text-primary transition-colors mx-auto mb-4" />
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-600 mt-2">PDF, DOCX up to 10MB</p>
                    </label>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  data-testid="button-submit-career"
                >
                  <Send className="w-4 h-4" />
                  Submit Application
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
