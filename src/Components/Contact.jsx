import { useState } from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left — Contact Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-purple-600 text-2xl" />
              <p>Kali mandir kasma marar, Khajauli, Bihar 847228</p>
            </div>
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-purple-600 text-2xl" />
              <p>info@libraryWallaha.com</p>
            </div>
            <div className="flex items-center gap-4">
              <FaPhone className="text-purple-600 text-2xl" />
              <p>+91 7673835100</p>
            </div>

            {/* Map */}
            <div className="mt-6 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                title="Library Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3567.123456789!2d86.060000!3d26.374000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4d123456789ab%3A0xabcdef1234567890!2sKhajauli%2C%20Madhubani%2C%20Bihar%20847424!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block mb-2 font-semibold">Name</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 font-semibold">Email</label>
                    <input
                      type="email"
                      placeholder="Your Email"
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 font-semibold">Message</label>
                    <textarea
                      rows="5"
                      placeholder="Your Message"
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors w-full"
                  >
                    Send Message
                  </button>
                </form>
              ) : (
                <div className="text-center py-16">
                  <h3 className="text-2xl font-bold text-green-600 mb-3">
                    ✅ Thank You!
                  </h3>
                  <p className="text-gray-600">
                    Your message has been sent successfully.  
                    We’ll get back to you soon 😊
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
