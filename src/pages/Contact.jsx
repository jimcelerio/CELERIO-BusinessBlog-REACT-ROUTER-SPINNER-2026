import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <>
      <section className="bg-linear-to-br from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <Mail className="w-12 h-12 text-white mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Get in Touch
          </h1>
          <p className="text-white/90 text-base mt-3">
            Have a question or want to collaborate? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-slate-800 font-bold text-lg mb-8">
                Contact Information
              </h2>

              <div className="flex items-start gap-4 mb-8">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-slate-800 font-semibold text-sm">Email</p>
                  <p className="text-gray-600 text-sm">
                    hello@businessblog.com
                  </p>
                  <p className="text-gray-600 text-sm">
                    support@businessblog.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-8">
                <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-slate-800 font-semibold text-sm">Phone</p>
                  <p className="text-gray-600 text-sm">+1 (555) 123-4567</p>
                  <p className="text-gray-600 text-sm">Mon-Fri 9am-6pm EST</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-slate-800 font-semibold text-sm">Office</p>
                  <p className="text-gray-600 text-sm">123 Business Ave</p>
                  <p className="text-gray-600 text-sm">New York, NY 10001</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-slate-800 font-bold text-2xl mb-6">
                Send us a Message
              </h2>
              <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-800 font-medium text-sm mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-800 font-medium text-sm mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-slate-800 font-medium text-sm mb-2">
                      Subject *
                    </label>
                    <select className="bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-700">
                      <option value="">Select a topic...</option>
                      <option>General Inquiry</option>
                      <option>Partnership</option>
                      <option>Advertising</option>
                      <option>Technical Support</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-slate-800 font-medium text-sm mb-2">
                      Message *
                    </label>
                    <textarea
                      placeholder="Tell us how we can help you..."
                      rows="5"
                      className="bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold mt-6 hover:bg-blue-700 transition flex items-center gap-2"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d62425.29153951411!2d-74.0263959293193!3d40.726235075934035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s123%20Business%20Ave%2C%20New%20York%2C%20NY!5e1!3m2!1sen!2sph!4v1775619684337!5m2!1sen!2sph"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="BusinessBlog Office Location"
          />
        </div>
      </section>
    </>
  );
};

export default Contact;
