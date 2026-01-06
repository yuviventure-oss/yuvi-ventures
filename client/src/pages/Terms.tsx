import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="container px-6 mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Terms of Service</h1>
            <p className="text-gray-400 mb-12">Effective Date: January 1, 2026</p>

            <div className="prose prose-invert prose-primary max-w-none space-y-8 text-gray-300">
              <section>
                <p>
                  Welcome to Yuvi Ventures. These Terms of Service (“Terms”) govern your access to and use of our website, products, and services. By visiting our site or engaging with our services (such as Yuvi Marketing or Yuvi Vita), you agree to comply with these Terms.
                </p>
                <p className="mt-4 italic">Please read carefully.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. DEFINITIONS</h2>
                <p>
                  “Company”, “We”, “Us”, “Our” refers to Yuvi Ventures Private Limited, including its divisions such as Yuvi Marketing and Yuvi Vita.
                  “User”, “You” refers to any person who visits or uses our website or services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. ACCEPTANCE OF TERMS</h2>
                <p>
                  By accessing or using our website or services, you agree to these Terms, our Privacy Policy, and any additional terms related to specific services (e.g., branding projects or product delivery).
                </p>
                <p className="mt-4">If you do not agree, please do not use our services.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. SERVICES WE PROVIDE</h2>
                <p>Yuvi Ventures offers different services through its divisions:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li><strong>Yuvi Marketing</strong> – Creative advertising, branding, and digital marketing services</li>
                  <li><strong>Yuvi Vita</strong> – Premium packaged drinking water, including custom-labeled bottles</li>
                </ul>
                <p className="mt-4">We may add or modify services at any time. Specific terms may apply per division.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. ELIGIBILITY</h2>
                <p>
                  You must be at least 18 years old and legally able to enter into a binding contract to use our services. If you're using our services on behalf of a company, you're confirming you are authorized to do so.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. USER RESPONSIBILITIES</h2>
                <p>You agree to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Provide accurate and complete information when using our contact forms or placing orders</li>
                  <li>Not use the website for any unlawful purpose</li>
                  <li>Not resell or replicate our branding/intellectual property without written permission</li>
                  <li>Respect copyright, trademarks, and proprietary content on the site</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. PAYMENTS & BILLING</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">For Yuvi Marketing (project-based services):</h3>
                    <ul className="list-disc pl-6 space-y-1 mt-2">
                      <li>All quotes are provided after consultation</li>
                      <li>Advance payment required unless otherwise agreed</li>
                      <li>Work begins post confirmation and signed agreement</li>
                      <li>Custom deliverables are non-refundable once partially or fully completed</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">For Yuvi Vita (product sales):</h3>
                    <ul className="list-disc pl-6 space-y-1 mt-2">
                      <li>Prices subject to change without notice</li>
                      <li>All orders are prepaid unless agreed for B2B terms</li>
                      <li>Shipping/delivery charges may apply based on location</li>
                      <li>Orders once processed cannot be refunded unless defective</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">7. INTELLECTUAL PROPERTY</h2>
                <p>
                  All content, designs, logos, and trademarks, including the Yuvi Ventures brand and logos, belong to Yuvi Ventures Pvt. Ltd or its licensors. You may not copy, use, or modify them without permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">8. THIRD-PARTY LINKS</h2>
                <p>
                  Our website may contain links to third-party websites or tools. We are not responsible for content, services, or privacy practices outside of our control.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">9. USER-GENERATED CONTENT</h2>
                <p>
                  If you provide testimonials, reviews, or project success stories, you agree that we may use that content (with consent) on our platform or promotional materials.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">10. LIMITATION OF LIABILITY</h2>
                <p>Yuvi Ventures is not liable for:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Any indirect or consequential losses (e.g., revenue, data, reputation)</li>
                  <li>Delays caused by external vendors, weather, or government action</li>
                  <li>Loss from unauthorized access to your data or account (unless due to our proven negligence)</li>
                </ul>
                <p className="mt-4">Our liability is always limited to the amount you paid for the specific service in question.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">11. MODIFICATIONS TO TERMS</h2>
                <p>
                  We may update these terms from time to time. When we do, we’ll update the “Effective Date.” Continued use of the site or services means you accept the revised terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">12. TERMINATION</h2>
                <p>We reserve the right to suspend or terminate your access to services at any time for violation of these terms, unlawful behavior, or nonpayment.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">13. GOVERNING LAW</h2>
                <p>
                  These Terms are governed by and interpreted under the laws of India. Any disputes shall be resolved in the courts of Nagpur, Maharashtra.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">14. CONTACT US</h2>
                <p>If you have any questions about these Terms, please reach out:</p>
                <div className="mt-4 p-6 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-white font-bold">Yuvi Ventures</p>
                  <p>📧 yuviventure@gmail.com</p>
                  <p>📞 Customer Care: +91 7709652421</p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
