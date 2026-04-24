/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-wood font-semibold tracking-wider uppercase text-sm">GET IN TOUCH</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Visit Shreeji Furniture</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center text-brand-dark shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Our Location</h4>
                  <p className="text-stone-500">Khambhat Road, Anand District, <br />Gujarat, India - 388620</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center text-brand-dark shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Direct Call</h4>
                  <a href="tel:9979279098" className="text-brand-wood font-semibold text-lg hover:underline transition-all">+91 99792 79098</a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center text-brand-dark shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Email Us</h4>
                  <a href="mailto:panchal.raghu@gmail.com" className="text-brand-wood font-semibold text-lg hover:underline transition-all">panchal.raghu@gmail.com</a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center text-brand-dark shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Work Hours</h4>
                  <p className="text-stone-500">Mon - Sat: 10:00 AM - 08:00 PM<br />Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
               <a
                href="https://wa.me/919979279098?text=Hi%20Shreeji%20Furniture,%20I'd%20like%20to%20visit%20your%20showroom"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-brand-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-brand-dark/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle size={20} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl border-stone-200 border bg-stone-100 grayscale hover:grayscale-0 transition-all duration-1000 group"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117926.47141549419!2d72.56942129596164!3d22.5619175782784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e4eeb00000001%3A0x8a9236d8d6462767!2sAnand%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1713802624000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="transition-transform duration-1000 group-hover:scale-110"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
