"use client";
import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Users,
  User,
  Fingerprint,
  Landmark,
  Truck,
  Headphones,
  CalendarDays,
  MessageSquare,
  Lock,
  Eye,
  ShieldCheck,
  Star,
  Verified,
  QrCode,
  Building2,
} from "lucide-react";
import "./hero.css";

const API_BASE =
  // process.env.NEXT_PUBLIC_API_URL || "https://app.mygatebell.com/backend";
  process.env.NEXT_PUBLIC_API_URL || "https://magenta-grouse-563358.hostingersite.com/backend";

async function submitSocietyRegistration(
  data: Record<string, string | number | null>,
) {
  const res = await fetch(`${API_BASE}/public/society-registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok || json.status === false || json.success === false) {
    throw new Error(json.message || "Submission failed. Please try again.");
  }
  return json;
}

const Home: React.FC = () => {
  const [form, setForm] = useState({
    societyName: "",
    city: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (submitting || submitted) return;
    const phone = form.contactPhone.replace(/[\s()-]/g, "").replace(/^\+91/, "");
    if (!/^[6-9]\d{9}$/.test(phone) || /^(\d)\1+$/.test(phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      document.getElementById("contactPhone")?.focus();
      return;
    }
    setSubmitting(true);
    try {
      await submitSocietyRegistration({
        societyName: form.societyName.trim(),
        address: "",
        city: form.city.trim(),
        state: "",
        pincode: "",
        towers: 1,
        totalFlats: 0,
        contactName: form.contactName.trim(),
        contactEmail: form.contactEmail.trim(),
        contactPhone: phone,
        gst: null,
        pan: null,
        message: form.message.trim(),
      });
      setSubmitted(true);
    } catch {
      setError("We could not confirm your request. Please contact support@mygatebell.com for help.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface font-body-md text-on-background scroll-smooth">
      <section className="mgb-hero">
        <img src="/assets/heroBackground-1920.webp" srcSet="/assets/heroBackground-768.webp 768w, /assets/heroBackground-1920.webp 1920w" sizes="100vw" alt="" fetchPriority="high" width="1920" height="1280" />
        <article>
          <small>MyGateBell</small>
          <h1 className="font-bold">Smart security starts at your gate</h1>
          <p>Approve visitors, track deliveries and get real-time security alerts for your housing society.</p>
          <nav aria-label="Get started">
            <a href="#demoSection">Book a demo</a>
            <a href="https://play.google.com/store/apps/details?id=com.mygatebell.app">Download app</a>
          </nav>
        </article>
      </section>

      {/* Product Overview */}
      <section className="bg-white py-section_padding overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <p className="text-secondary font-label-caps uppercase tracking-widest mb-4">
              Every Community Needs
            </p>
            <h2 className="font-h2 text-h2 text-primary">
              Tailored Solutions for Everyone
            </h2>
          </div>
          <div className="grid lg:grid-cols-12 gap-gutter items-stretch">
            <div className="lg:col-span-7 bg-surface-container-low rounded-xl p-10 flex flex-col justify-between group hover:shadow-ambient transition-all border border-transparent hover:border-secondary/10">
              <div className="max-w-md">
                <Users className="w-10 h-10 text-secondary mb-6" />
                <h3 className="font-h2 text-3xl mb-4">For RWA Committees</h3>
                <p className="text-on-surface-variant mb-8 font-body-md">
                  Streamline accounting, resolve helpdesk tickets faster, and
                  make data-driven decisions for your complex.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />{" "}
                    Automated Dues Collection
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary" /> Facility
                    Management & Booking
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary" /> Verified
                    Vendor Management
                  </li>
                </ul>
              </div>
              <div className="relative mt-8 h-64 overflow-hidden rounded-lg">
                <img
                  alt="Dashboard Mockup"
                  className="w-full object-cover transform translate-y-10 group-hover:translate-y-0 transition-transform duration-700 rounded-md"
                  src="/assets/admin-panel-mockup-1280.webp" srcSet="/assets/admin-panel-mockup-640.webp 640w, /assets/admin-panel-mockup-1280.webp 1280w" sizes="(min-width: 1024px) 50vw, 100vw" loading="lazy" decoding="async"
                />
              </div>
            </div>
            <div className="lg:col-span-5 bg-primary-container text-white rounded-xl p-10 flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <User className="w-10 h-10 text-secondary mb-6" />
                <h3 className="font-h2 text-3xl mb-4">For Residents</h3>
                <p className="text-primary-fixed-dim mb-8 font-body-md">
                  Your one-stop app for security, convenience, and community
                  engagement.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />{" "}
                    One-click Guest Approval
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary" /> Delivery
                    Pre-approvals
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary" /> Daily
                    Help Attendance
                  </li>
                </ul>
              </div>
              <div className="relative mt-8 h-64 flex justify-center">
                <img
                  alt="Mobile Mockup"
                  className="h-full object-contain transform translate-y-10 group-hover:translate-y-0 transition-transform duration-700 rounded-md"
                  src="/assets/resident-dashbaord-mockup-1280.webp" srcSet="/assets/resident-dashbaord-mockup-640.webp 640w, /assets/resident-dashbaord-mockup-1280.webp 1280w" sizes="(min-width: 1024px) 50vw, 100vw" loading="lazy" decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="bg-surface py-section_padding">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-16">
            <h2 className="font-h2 text-h2 text-primary mb-4">
              Built for Every Moment
            </h2>
            <p className="text-on-surface-variant max-w-2xl font-body-lg">
              A comprehensive suite of features designed to handle the
              complexities of modern community living.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            <div className="md:col-span-4 md:row-span-2 bg-white rounded-xl p-8 border border-surface-variant shadow-sm hover:shadow-ambient transition-all group overflow-hidden">
              <Fingerprint className="w-9 h-9 text-secondary mb-4" />
              <h4 className="font-h2 text-2xl mb-2">Visitor Management</h4>
              <p className="text-on-surface-variant mb-6">
                Real-time alerts, digital logs, and AI-powered visitor
                verification.
              </p>
              <div className="mt-4 bg-surface-container-low rounded-lg p-4 h-64">
                <img
                  loading="lazy" alt="Security Guard"
                  className="w-full h-full object-cover rounded-md opacity-80 group-hover:opacity-100 transition-opacity"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSW4IP8EWGX2pWfaAOcDYoCq5UoayM7QRaohUNSEKBl3a-D7ugYp2zpNlQTd_hYRY7wUkFwTt5yAHnfVsw7YeI4xnnWjdBVtYkxddiIeFxlJ6OdgjIEbKcjpNsm9YUav7Wunc2nZXhw4F22WyaqusVx5gKPZ2p0fmPG3sIAeE78x06N8dPhv3kjkMGKtz_qWZFGXk-STriM4aayp9CMTIiw_vusiI3tNJ7xnaxy57gvs49eOMtMRBtB0Km9r8PcaUIW__mhG_8ZT4"
                />
              </div>
            </div>
            <div className="md:col-span-2 bg-white rounded-xl p-8 border border-surface-variant shadow-sm hover:shadow-ambient transition-all group">
              <Landmark className="w-9 h-9 text-secondary mb-4" />
              <h4 className="font-h2 text-2xl mb-2">Smart Accounting</h4>
              <p className="text-on-surface-variant">
                Automated billing, invoicing and GST-ready reports.
              </p>
            </div>
            <div className="md:col-span-2 bg-white rounded-xl p-8 border border-surface-variant shadow-sm hover:shadow-ambient transition-all group">
              <Truck className="w-9 h-9 text-secondary mb-4" />
              <h4 className="font-h2 text-2xl mb-2">Delivery</h4>
              <p className="text-on-surface-variant">
                Package management and e-commerce verification.
              </p>
            </div>
            <div className="md:col-span-2 bg-white rounded-xl p-8 border border-surface-variant shadow-sm hover:shadow-ambient transition-all group">
              <Headphones className="w-9 h-9 text-secondary mb-4" />
              <h4 className="font-h2 text-2xl mb-2">Helpdesk</h4>
              <p className="text-on-surface-variant">
                Instant complaint tracking and service reminders.
              </p>
            </div>
            <div className="md:col-span-2 bg-white rounded-xl p-8 border border-surface-variant shadow-sm hover:shadow-ambient transition-all group">
              <CalendarDays className="w-9 h-9 text-secondary mb-4" />
              <h4 className="font-h2 text-2xl mb-2">Facility Booking</h4>
              <p className="text-on-surface-variant">
                Clubhouse, tennis court, and party hall scheduling.
              </p>
            </div>
            <div className="md:col-span-2 bg-white rounded-xl p-8 border border-surface-variant shadow-sm hover:shadow-ambient transition-all group">
              <MessageSquare className="w-9 h-9 text-secondary mb-4" />
              <h4 className="font-h2 text-2xl mb-2">Community Feed</h4>
              <p className="text-on-surface-variant">
                Notice boards, discussions, and neighborhood polls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="bg-primary py-section_padding overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-secondary font-label-caps uppercase tracking-widest mb-4">
              Enterprise Grade Security
            </p>
            <h2 className="font-h2 text-h2 text-white mb-8">
              Uncompromising Trust for Your Home
            </h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Lock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-h2 text-xl text-white mb-2">
                      Visitor approvals
                  </h4>
                  <p className="text-primary-fixed-dim">
                      Review entry requests before visitors enter your society.

                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-h2 text-xl text-white mb-2">
                      Entry history
                  </h4>
                  <p className="text-primary-fixed-dim">
                      Check visitor records with your society administrator.

                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-h2 text-xl text-white mb-2">
                      Data privacy
                  </h4>
                  <p className="text-primary-fixed-dim">
                      <a className="underline" href="/privacy-policy">Read our privacy policy</a> to learn how we handle personal data.

                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-secondary/20 rounded-2xl blur-2xl group-hover:bg-secondary/30 transition-all duration-500"></div>
            <img
              loading="lazy" alt="Community Entrance"
              className="relative rounded-2xl shadow-2xl z-10 w-full object-cover aspect-[4/3]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZGTlEM2vszZgdU-IvlmkoVVGiQLYzxhCvnkJDlPm6Tqt9SuijxL7ZiMmAjEaVYG0AEIVM27bDg1PFKDqc3qty6j-YzUCXN82wMX18w4EWYVLXOrRhDhXwgAL_7EaZaVjlRc7axfq7TjzpNvdM-90naR2aQmm9hUgGnGfOxEQc0YXyZc1NBCH06vGhytivQPZgHC53K1EGNzZ7j8kv3Fyqzo-KKuXYXtjCqi5C3FEUtsmjOlU9bdKGFcZOxQ2hdn6SazUwFyuxfm0"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface-bright py-section_padding">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="font-h2 text-h2 text-primary mb-4">
              The Implementation Path
            </h2>
            <p className="text-on-surface-variant font-body-lg">
              Ask about the setup timeline for your society during your demo.
            </p>
          </div>
          <div className="relative grid md:grid-cols-3 gap-12">
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-ambient border border-secondary/10 text-secondary font-bold text-xl">
                1
              </div>
              <h4 className="font-h2 text-xl mb-3">Register</h4>
              <p className="text-on-surface-variant font-body-md">
                Sign up your community and upload basic details of flats and
                owners.
              </p>
            </div>
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-ambient border border-secondary/10 text-secondary font-bold text-xl">
                2
              </div>
              <h4 className="font-h2 text-xl mb-3">Onboard</h4>
              <p className="text-on-surface-variant font-body-md">
                Our team provides on-site training for guards and digital setup
                for residents.
              </p>
            </div>
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 shadow-ambient text-white font-bold text-xl">
                3
              </div>
              <h4 className="font-h2 text-xl mb-3">Go Live</h4>
              <p className="text-on-surface-variant font-body-md">
                Switch on the smart gate and enjoy a safer, more connected
                lifestyle.
              </p>
            </div>
            <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-secondary/20 z-0"></div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section
        id="demoSection"
        className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40"
      >
        {/* Soft decorative blobs */}
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-secondary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />

        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #0f172a 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 py-20 lg:py-28">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-secondary/8 border border-secondary/10 rounded-full px-5 py-2 mb-6">
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-secondary text-xs font-semibold tracking-widest uppercase">
                Request a Demo
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-5">
              See{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-600">
                MyGateBell
              </span>{" "}
              in Action
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Request a personalized demo to see how MyGateBell can solve your
              community's unique challenges.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Left Column — Trust & Info */}
            <div className="lg:col-span-2 space-y-8 lg:sticky lg:top-28">
              {/* Feature cards */}
              <div className="space-y-4">
                {[
                  {
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                        />
                      </svg>
                    ),
                  title: "Visitor management",
                  desc: "See how guards record arrivals",

                  },
                  {
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                        />
                      </svg>
                    ),
                    title: "Instant Visitor Alerts",
                  desc: "Review entry requests on your phone",
                  },
                  {
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    ),
                  title: "Support options",
                  desc: "Compare the support included with each plan",

                  },
                  {
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                        />
                      </svg>
                    ),
                  title: "Community notices",
                  desc: "Share updates with residents",

                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200/80 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/5 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center group-hover:bg-secondary/15 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-slate-900 text-sm font-semibold mb-0.5">
                        {item.title}
                      </h4>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column — Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xl shadow-slate-200/50">
                {submitted ? (
                  <div role="status" className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
                    <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                      Request Submitted!
                    </h3>
                    <p className="text-slate-500 max-w-sm leading-relaxed">
                    We received your demo request. Our team will use the contact details you provided.

                    </p>
                  </div>
                ) : (
                  <form className="space-y-7" onSubmit={handleSubmit}>
                    {error && !error.startsWith("Enter a valid") && (
                      <div role="alert" className="flex items-start gap-3 bg-red-50 border border-red-200/80 rounded-xl px-4 py-3.5 animate-fade-in">
                        <svg
                          className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                          />
                        </svg>
                        <span className="text-red-700 text-sm">{error}</span>
                      </div>
                    )}

                    {/* ── Society Details ── */}
                    <div className="space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-secondary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-slate-900 text-sm font-bold">
                            Society Details
                          </h3>
                          <p className="text-slate-400 text-xs">
                            Information about your community
                          </p>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label htmlFor="societyName" className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
                            Society / Community Name{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <input
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary/40 transition-all"
                            placeholder="e.g. Ferns City"
                            type="text"
                            id="societyName" name="societyName" pattern=".*\S.*" title="Enter a value other than spaces"
                            value={form.societyName}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="city" className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
                            City <span className="text-red-500">*</span>
                          </label>
                          <input
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary/40 transition-all"
                            placeholder="e.g. Bengaluru"
                            type="text"
                            id="city" name="city" pattern=".*\S.*" title="Enter a value other than spaces"
                            value={form.city}
                            onChange={handleChange}
                            required
                          />
                        </div>

                      </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-slate-100" />

                    {/* ── Contact Details ── */}
                    <div className="space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-secondary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-slate-900 text-sm font-bold">
                            Contact Details
                          </h3>
                          <p className="text-slate-400 text-xs">
                            How we can reach you
                          </p>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label htmlFor="contactName" className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
                            Contact Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary/40 transition-all"
                            placeholder="Your full name"
                            type="text"
                            id="contactName" name="contactName" pattern=".*\S.*" title="Enter a value other than spaces"
                            value={form.contactName}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="contactEmail" className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary/40 transition-all"
                            placeholder="you@example.com"
                            type="email"
                            id="contactEmail" name="contactEmail" pattern=".+@.+\..+" title="Enter your complete email address"
                            value={form.contactEmail}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="contactPhone" className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
                            Phone <span className="text-red-500">*</span>
                          </label>
                          <input
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary/40 transition-all"
                            placeholder="+91 98765 43210"
                            type="tel"
                            aria-describedby="phoneError" id="contactPhone" name="contactPhone"
                            value={form.contactPhone}
                            onChange={handleChange}
                            required
                          />
                          <span role="alert" id="phoneError" className="text-sm text-red-700">{error.startsWith("Enter a valid") ? error : ""}</span>
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="message" className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
                            Message
                          </label>
                          <textarea
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary/40 transition-all resize-none"
                            placeholder="Any specific requirements or questions..."
                            rows={3}
                            id="message" name="message"
                            value={form.message}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group relative w-full py-4 px-6 rounded-xl font-bold text-sm text-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-secondary/25 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-secondary to-blue-600 group-hover:from-secondary group-hover:to-secondary transition-all duration-500" />
                        <span className="relative flex items-center justify-center gap-2">
                          {submitting ? (
                            <>
                              <svg
                                className="animate-spin w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                />
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                              </svg>
                              Submitting...
                            </>
                          ) : (
                            <>
                              Submit Request
                              <svg
                                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                />
                              </svg>
                            </>
                          )}
                        </span>
                      </button>

                      <p className="text-center text-slate-400 text-xs mt-4">
                      See how we use your details in our <a href="/privacy-policy" className="underline">Privacy Policy</a>. <a href="mailto:support@mygatebell.com?subject=Request%20for%20service%20terms" className="underline">Request service terms</a>.

                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Banner */}
      <section className="bg-secondary-container py-section_padding">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <h2 className="font-h2 text-h2 mb-6">Security in Your Pocket</h2>
            <p className="font-body-lg mb-10 opacity-90">
              Download the MyGateBell app today and start enjoying a smarter,
              more secure lifestyle for you and your family.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <a href="https://play.google.com/store/apps/details?id=com.mygatebell.app" target="_blank">
                <img
                  alt="Play Store"
                  className="bg-white p-1 h-10 rounded-md"
                  src="/assets/google-play.png"
                />
              </a>
            </div>
            <div className="flex items-center gap-6">
              <div className="p-3 bg-white rounded-xl">
                <div className="w-24 h-24 bg-gray-100 flex items-center justify-center">
                  <img src="/assets/playstore-qr.png" alt="QR Code" />
                </div>
              </div>
              <p className="text-sm">
                Scan the QR code
                <br />
                <span className="font-bold">to download instantly</span>
              </p>
            </div>
          </div>
          <div className="relative flex justify-center items-end">
            <div className="relative w-full max-w-sm">
              <img
                alt="Phone App"
                className="rounded-[40px] border-[6px] border-white shadow-2xl"
                src="/assets/cta-section-1280.webp" srcSet="/assets/cta-section-640.webp 640w, /assets/cta-section-1280.webp 1280w" sizes="(min-width: 1024px) 50vw, 100vw" loading="lazy" decoding="async"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
