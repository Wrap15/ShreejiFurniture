/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, IndianRupee, SwatchBook, Users } from 'lucide-react';

const REASONS = [
  {
    title: 'High Quality Materials',
    description: 'We use premium teak, engineered wood, and durable fabrics to ensure your furniture lasts for generations.',
    icon: Award
  },
  {
    title: 'Affordable Pricing',
    description: 'Luxury designs shouldn\'t break the bank. We offer competitive pricing by managing our own production.',
    icon: IndianRupee
  },
  {
    title: 'Custom Designs',
    description: 'Nothing is standard. Every piece can be modified to match your specific taste and space requirements.',
    icon: SwatchBook
  },
  {
    title: 'Trusted Local Business',
    description: 'Serving Khambhat and Anand since 2010. We take pride in our community and building lasting relationships.',
    icon: Users
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12">
          {REASONS.map((reason, idx) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6 group"
            >
              <div className="w-16 h-16 rounded-[24px] bg-stone-50 flex items-center justify-center text-brand-dark transition-all duration-300 group-hover:bg-brand-dark group-hover:text-white group-hover:rotate-6 group-hover:shadow-xl">
                <reason.icon size={32} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-stone-900 leading-tight tracking-tight">
                  {reason.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
