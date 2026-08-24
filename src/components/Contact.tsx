import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    subject: 'Trekking & Permits',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block px-3.5 py-1.5 bg-crimson-50 text-crimson-800 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-crimson-200/60">
            Official Helpdesk & Inquiries
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Connect with Nepal Tourism Board
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Have questions about visas, trekking permits, safety advisories, or travel itineraries? Our tourist service team is at your assistance.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Official Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
                Headquarters & Information Center
              </h3>

              <div className="space-y-5 text-sm">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-crimson-50 text-crimson-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Head Office Location</div>
                    <div className="text-gray-600 leading-relaxed">
                      Nepal Tourism Board Building<br />
                      Bhrikutimandap, Kathmandu, Nepal
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-crimson-50 text-crimson-700 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Telephone Inquiries</div>
                    <div className="text-gray-600">
                      +977-1-4256909 / +977-1-4256961<br />
                      <span className="text-xs text-crimson-700 font-semibold">Hotline: 1144 (Tourist Police)</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-crimson-50 text-crimson-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Official Email Addresses</div>
                    <div className="text-gray-600">
                      info@nepaltourismboard.gov.np<br />
                      touristpolice@nepal.gov.np
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-crimson-50 text-crimson-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Working Hours</div>
                    <div className="text-gray-600">
                      Sunday – Friday: 9:00 AM – 5:00 PM (NPT)<br />
                      <span className="text-xs text-gray-400">(Closed on Saturdays & Public Holidays)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tourist Police Assistance Card */}
            <div className="bg-gradient-to-r from-crimson-900 to-crimson-950 p-6 rounded-3xl text-white shadow-xl flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-2xl shrink-0">
                <ShieldAlert className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h4 className="font-extrabold text-white text-base mb-1">24/7 Tourist Police Emergency</h4>
                <p className="text-xs text-crimson-100 leading-relaxed mb-3">
                  Dedicated assistance for lost belongings, travel safety, emergency rescue coordination, and tourist security.
                </p>
                <a
                  href="tel:1144"
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-amber-400 text-gray-900 px-3 py-1.5 rounded-lg hover:bg-amber-300 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Toll-Free Hotline 1144</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Official Tourist Inquiry Form
              </h3>

              {submitted ? (
                <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 space-y-4 animate-fade-in-up">
                  <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold">Inquiry Submitted Successfully</h4>
                  <p className="text-sm text-emerald-800 leading-relaxed max-w-md mx-auto">
                    Thank you, <strong>{formData.name}</strong>. Your message has been routed to the Nepal Tourism Board Information Desk. An officer will respond to <strong>{formData.email}</strong> within 1-2 business days.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 bg-emerald-700 text-white text-xs font-bold rounded-xl hover:bg-emerald-800 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-crimson-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@example.com"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-crimson-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-crimson-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Country of Origin
                      </label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        placeholder="e.g. Australia"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-crimson-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-crimson-500 bg-white"
                    >
                      <option value="Trekking & Permits">TIMS & Trekking Permits</option>
                      <option value="Visa Guidelines">Tourist Visa & Entry Requirements</option>
                      <option value="Mountaineering">Mountaineering Expedition Rules</option>
                      <option value="Cultural Tours">Heritage & Cultural Tour Packages</option>
                      <option value="General Feedback">General Travel Inquiry / Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Your Message / Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please share details about your travel dates, route, group size or specific questions..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-crimson-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-crimson-600 to-crimson-700 hover:from-crimson-700 hover:to-crimson-800 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Submit Inquiry</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
