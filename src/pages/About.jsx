import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SEO from "@/components/SEO";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.tawfiq.in/about#webpage",
      "url": "https://www.tawfiq.in/about",
      "name": "About Tawfiq - Islamic Prayer Tracker App",
      "description": "Learn about Tawfiq, the #1 Islamic prayer tracker app founded by Shaik Wasim Jaffer. Discover our story, mission, and how we help Muslims worldwide stay consistent in worship.",
      "isPartOf": {
        "@id": "https://www.tawfiq.in/#website"
      },
      "about": {
        "@id": "https://www.tawfiq.in/#organization"
      },
      "breadcrumb": {
        "@id": "https://www.tawfiq.in/about#breadcrumb"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://www.tawfiq.in/#organization",
      "name": "Tawfiq",
      "url": "https://www.tawfiq.in/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://www.tawfiq.in/#logo",
        "url": "https://www.tawfiq.in/tawfiq.png",
        "caption": "Tawfiq Islamic Prayer Companion"
      },
      "founder": {
        "@id": "https://www.tawfiq.in/#founder"
      }
    },
    {
      "@type": "Person",
      "@id": "https://www.tawfiq.in/#founder",
      "name": "Shaik Wasim Jaffer",
      "jobTitle": "Founder of Tawfiq",
      "worksFor": {
        "@id": "https://www.tawfiq.in/#organization"
      },
      "sameAs": [
        "https://www.linkedin.com/in/shaik-wasim-jaffer-b8157140a/",
        "https://github.com/shaikwasimjaffer"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.tawfiq.in/about#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.tawfiq.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About",
          "item": "https://www.tawfiq.in/about"
        }
      ]
    }
  ]
};

export default function About() {
  return (
    <SEO
      title="About Tawfiq - Islamic Prayer Tracker App"
      description="Learn about Tawfiq, the #1 Islamic prayer tracker app founded by Shaik Wasim Jaffer. Discover our story, mission, and how we help Muslims worldwide stay consistent in worship."
      canonical="https://www.tawfiq.in/about"
      structuredData={structuredData}
    >
    {/* THE FIX: Changed to a fixed overlay (fixed top-0 left-0 w-full h-[100dvh]).
        This forces the component to be exactly the size of the screen and scroll internally. */}
    <motion.div
      initial={{ x: "100%", boxShadow: "-30px 0 50px rgba(28, 25, 23, 0.15)" }}
      animate={{ x: 0, boxShadow: "0px 0 0px rgba(28, 25, 23, 0)" }}
      exit={{ x: "-30%", opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full h-[100dvh] overflow-y-auto bg-[#F0FDF4] z-[100] font-['Geist',sans-serif]"
    >
      <div className="max-w-3xl mx-auto px-6 pt-10 pb-24 md:py-20 lg:px-10 min-h-full">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-12 md:mb-16">
          <Link
            to="/"
            className="font-['Newsreader',serif] text-2xl text-green-950 tracking-tight transition-opacity hover:opacity-75"
          >
            Tawfiq
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-green-800 hover:text-green-950 transition-colors group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform duration-300">
              &larr;
            </span>
            <span>Return to Tawfiq</span>
          </Link>
        </div>

        {/* Hero Header */}
        <div className="mb-12 md:mb-14">
          <span className="text-[11px] tracking-[0.25em] uppercase text-[#16A34A] font-semibold block mb-3">
            About Tawfiq
          </span>
          <h1 className="font-['Newsreader',serif] font-light text-4xl sm:text-5xl md:text-6xl text-green-950 tracking-tight leading-[1.08] mb-6">
            A calm space for{" "}
            <span className="italic text-[#16A34A]">daily worship.</span>
          </h1>
          <p className="text-green-900/80 text-base sm:text-lg leading-relaxed font-light">
            Tawfiq is a thoughtful companion designed to support your spiritual
            journey through intuitive technology. Born from a desire to blend
            timeless faith practices with modern convenience, our platform helps
            Muslims around the world stay consistent in their worship and
            reflection.
          </p>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-green-300/60 via-green-200/40 to-transparent mb-12" />

        {/* Main Content */}
        <div className="space-y-12 text-green-900/85 leading-relaxed text-[15px] sm:text-base font-light">
          {/* Our Story */}
          <section>
            <h2 className="font-['Newsreader',serif] font-light text-2xl sm:text-3xl text-green-950 mb-4">
              Our Story
            </h2>
            <p>
              Founded by a team of believers who understood the challenges of
              maintaining spiritual discipline in today&apos;s fast-paced world,
              Tawfiq began as a simple prayer tracker and has grown into a
              comprehensive worship companion. Every feature is crafted with
              care, informed by user feedback and Islamic principles. Learn more
              about our overarching purpose in{" "}
              <Link
                to="/mission"
                className="text-green-950 font-medium underline decoration-[#16A34A]/50 underline-offset-4 hover:text-[#16A34A] transition-colors"
              >
                Our Mission
              </Link>
              .
            </p>
          </section>

          {/* What We Offer */}
          <section>
            <h2 className="font-['Newsreader',serif] font-light text-2xl sm:text-3xl text-green-950 mb-4">
              What We Offer
            </h2>
            <p className="mb-6">
              From{" "}
              <Link
                to="/#qaza"
                className="text-green-950 font-medium underline decoration-[#16A34A]/50 underline-offset-4 hover:text-[#16A34A] transition-colors"
              >
                prayer tracking and Qaza management
              </Link>{" "}
              to{" "}
              <Link
                to="/#quran"
                className="text-green-950 font-medium underline decoration-[#16A34A]/50 underline-offset-4 hover:text-[#16A34A] transition-colors"
              >
                Quran reading progress
              </Link>{" "}
              and dhikr counters, Tawfiq provides tools that make it easier to
              focus on what matters most—your connection with Allah. Our AI
              Companion offers guidance rooted in established scholarship, while
              our breathing verses section promotes mindfulness and tranquility.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/#qaza"
                className="p-5 rounded-2xl bg-white/80 border border-green-200/80 shadow-sm hover:border-[#16A34A]/50 hover:shadow-md transition-all duration-300 group"
              >
                <h3 className="font-['Newsreader',serif] text-xl text-green-950 group-hover:text-[#16A34A] transition-colors mb-1.5">
                  Salah &amp; Qaza Recovery
                </h3>
                <p className="text-sm text-green-800/80 leading-relaxed">
                  Track daily prayers and gently clear missed Qaza without
                  guilt-based streaks.
                </p>
              </Link>

              <Link
                to="/#quran"
                className="p-5 rounded-2xl bg-white/80 border border-green-200/80 shadow-sm hover:border-[#16A34A]/50 hover:shadow-md transition-all duration-300 group"
              >
                <h3 className="font-['Newsreader',serif] text-xl text-green-950 group-hover:text-[#16A34A] transition-colors mb-1.5">
                  The Quran &amp; Dhikr
                </h3>
                <p className="text-sm text-green-800/80 leading-relaxed">
                  Build a steady Quran reading habit with built-in dhikr
                  counters and breathing verses.
                </p>
              </Link>

              <Link
                to="/#tawfiq-ai"
                className="p-5 rounded-2xl bg-white/80 border border-green-200/80 shadow-sm hover:border-[#16A34A]/50 hover:shadow-md transition-all duration-300 group sm:col-span-2"
              >
                <h3 className="font-['Newsreader',serif] text-xl text-green-950 group-hover:text-[#16A34A] transition-colors mb-1.5">
                  Tawfiq AI Companion
                </h3>
                <p className="text-sm text-green-800/80 leading-relaxed">
                  Explore Islamic knowledge and ask sincere questions with
                  scholarly context across Madhhabs—completely free.
                </p>
              </Link>
            </div>
          </section>

          {/* The Story Behind Tawfiq */}
          <section className="space-y-5">
            <h2 className="font-['Newsreader',serif] font-light text-2xl sm:text-3xl text-green-950">
              The Story Behind Tawfiq
            </h2>
            <p>
              Tawfiq was created by Shaik Wasim Jaffer with a simple intention:
              to make useful Islamic tools accessible to people for free. For
              many Muslims, managing daily worship often meant navigating
              fragmented apps—one for prayer times, another for finding the
              Qibla, a spreadsheet or notebook for missed prayers, and separate
              tools for reading the Quran. Shaik Wasim wanted to build a single,
              calm space where believers could care for their religious routines
              without friction, commercial interruptions, or subscription fees.
            </p>
            <p>
              The platform brings together essential daily utilities in one
              cohesive experience: an algorithmic{" "}
              <Link
                to="/#qaza"
                className="text-green-950 font-medium underline decoration-[#16A34A]/50 underline-offset-4 hover:text-[#16A34A] transition-colors"
              >
                Qaza Prayer Calculator
              </Link>{" "}
              to help people calculate and gently clear their missed prayer debt
              without guilt, a Salah Tracker to build steady daily consistency,
              a reliable Qibla Finder, and direct access to{" "}
              <Link
                to="/#quran"
                className="text-green-950 font-medium underline decoration-[#16A34A]/50 underline-offset-4 hover:text-[#16A34A] transition-colors"
              >
                The Quran
              </Link>{" "}
              as part of their everyday spiritual routine.
            </p>
            <p>
              Among these tools,{" "}
              <Link
                to="/#tawfiq-ai"
                className="text-green-950 font-medium underline decoration-[#16A34A]/50 underline-offset-4 hover:text-[#16A34A] transition-colors"
              >
                Tawfiq AI
              </Link>{" "}
              holds a particularly meaningful place. Rather than functioning as
              a generic chatbot, its purpose is to make Islamic learning more
              accessible and approachable. It allows anyone—whether a lifelong
              practicing Muslim seeking scholarly context across different
              Madhhabs or someone returning to prayer after years away—to
              explore Islamic knowledge, ask sincere questions, and find
              authentic answers without having to pay for access to the feature.
            </p>

            {/* Founder Quote Card */}
            <blockquote className="my-8 p-6 sm:p-8 rounded-2xl bg-white/90 border border-green-200/90 shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#16A34A]" />
              <p className="italic font-['Newsreader',serif] text-green-950 text-lg sm:text-xl leading-relaxed">
                &ldquo;I wanted to build something that people could use for
                free, something that brings essential Islamic tools together and
                makes it easier for them to stay connected with their
                faith.&rdquo;
              </p>
              <footer className="mt-3 text-xs sm:text-sm font-medium text-[#16A34A] tracking-wide">
                — Shaik Wasim Jaffer, Founder of Tawfiq
              </footer>
            </blockquote>
          </section>

          {/* Commitment & Community */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
            <div>
              <h2 className="font-['Newsreader',serif] font-light text-2xl text-green-950 mb-3">
                Commitment to Excellence
              </h2>
              <p className="text-sm sm:text-[15px] text-green-900/80 leading-relaxed">
                We continuously refine our app to ensure it meets the highest
                standards of usability, privacy, and spiritual integrity. Your
                trust is paramount, and we strive to honor it through
                transparent practices and relentless improvement.
              </p>
            </div>

            <div>
              <h2 className="font-['Newsreader',serif] font-light text-2xl text-green-950 mb-3">
                Join Our Community
              </h2>
              <p className="text-sm sm:text-[15px] text-green-900/80 leading-relaxed">
                Tawfiq is more than an app—it&apos;s a growing community of
                individuals seeking barakah in their daily lives. We welcome you
                to share your experiences, provide feedback, and journey
                alongside fellow believers striving for tawfiq—divine success
                and facilitation.
              </p>
            </div>
          </section>
        </div>

        <div className="mt-14 pt-8 border-t border-green-200/70 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-green-800 hover:text-green-950 transition-colors group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform duration-300">
              &larr;
            </span>
            <span>Return to Tawfiq</span>
          </Link>
          <Link
            to="/mission"
            className="text-sm font-medium text-[#16A34A] hover:text-green-950 transition-colors"
          >
            Read Our Mission &rarr;
          </Link>
        </div>
      </div>
    </motion.div>
    </SEO>
  );
}