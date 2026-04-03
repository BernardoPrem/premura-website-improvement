"use client";

import { motion } from "framer-motion";
import { Clock, Video, Mail, Phone, MessageSquare } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";

export function ContactContent() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white text-navy-900">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left column: Info */}
          <div className="lg:col-span-2">
            <motion.div variants={fadeUp}>
              <SectionLabel className="mb-4">What to Expect</SectionLabel>
              <h2 className="text-2xl md:text-3xl font-display font-bold leading-tight mb-8">
                What to Expect on the Call
              </h2>
            </motion.div>

            {/* Call details */}
            <motion.div variants={fadeUp} className="space-y-4 mb-10">
              <div className="flex items-center gap-4 rounded-xl border border-navy-100 bg-offwhite p-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                  <Clock size={20} />
                </div>
                <div>
                  <span className="font-semibold text-navy-900">Duration:</span>{" "}
                  <span className="text-navy-600">30 minutes</span>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl border border-navy-100 bg-offwhite p-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                  <Video size={20} />
                </div>
                <div>
                  <span className="font-semibold text-navy-900">Format:</span>{" "}
                  <span className="text-navy-600">
                    One-on-one video call with a Premura team member
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-navy-600 leading-relaxed mb-12"
            >
              We&apos;ll cover your current sales operation, your service area,
              your goals, and how a dedicated call center campaign would look for
              your specific business. By the end of the call, you&apos;ll have a
              clear picture of how many agents you&apos;d need, which territories
              to target, and what your expected appointment flow could look like.
            </motion.p>

            {/* Other ways to reach us */}
            <motion.div variants={fadeUp}>
              <SectionLabel className="mb-4">Other Ways to Reach Us</SectionLabel>
              <div className="space-y-4 mt-6">
                <a
                  href="mailto:info@premura.org"
                  className="flex items-center gap-4 rounded-xl border border-navy-100 bg-offwhite p-4 hover:border-amber-500/30 transition-colors group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-navy-500">Email</p>
                    <p className="font-semibold text-navy-900">
                      info@premura.org
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+18885550142"
                  className="flex items-center gap-4 rounded-xl border border-navy-100 bg-offwhite p-4 hover:border-amber-500/30 transition-colors group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-navy-500">Phone</p>
                    <p className="font-semibold text-navy-900">
                      (888) 555-0142
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-xl border border-navy-100 bg-offwhite p-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-navy-500">Text</p>
                    <p className="font-semibold text-navy-900">
                      Text us anytime — it&apos;s the fastest way to reach the
                      right person.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right column: Calendar embed placeholder */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <div className="rounded-2xl border border-navy-100 bg-offwhite p-8 md:p-10 min-h-[600px] flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-6">
                <Video size={32} />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">
                Book Your Strategy Call
              </h3>
              <p className="text-navy-500 mb-8 max-w-md">
                Calendly or GoHighLevel calendar widget will be embedded here.
                Choose a time that works for you.
              </p>
              <div className="w-full max-w-lg rounded-xl border-2 border-dashed border-navy-200 bg-white p-12 text-center">
                <p className="text-navy-400 text-sm italic">
                  Calendar embed placeholder
                </p>
                <p className="text-navy-300 text-xs mt-2">
                  Replace this with your Calendly or GHL embed code
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
