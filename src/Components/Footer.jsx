import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {/* Branding */}
        <div>
          <h2 className="text-2xl font-bold text-purple-600 mb-4">LibraryWallah</h2>
          <p className="text-gray-400">
            Discover, learn, and explore with thousands of books at your fingertips.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-purple-600 transition-colors">Home</a></li>
            <li><a href="#services" className="hover:text-purple-600 transition-colors">Services</a></li>
            <li><a href="#contact" className="hover:text-purple-600 transition-colors">Contact</a></li>
            <li><a href="#about" className="hover:text-purple-600 transition-colors">About</a></li>
            
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="p-3 bg-purple-600 rounded-full hover:bg-purple-700 transition-colors"><FaFacebookF /></a>
            <a href="#" className="p-3 bg-purple-600 rounded-full hover:bg-purple-700 transition-colors"><FaTwitter /></a>
            <a href="https://www.instagram.com/monstersoul_boy/" className="p-3 bg-purple-600 rounded-full hover:bg-purple-700 transition-colors"><FaInstagram /></a>
            <a href="#" className="p-3 bg-purple-600 rounded-full hover:bg-purple-700 transition-colors"><FaLinkedinIn /></a>
          </div>

         {/* WhatsApp icon - separate div */}
<div className="mt-4"> {/* thoda upar spacing */}
  <a
    href="https://wa.me/917673835100"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center w-14 h-12 bg-green-600 rounded-full hover:bg-green-700 transition-colors p-1"
  >
    <FaWhatsapp className="text-3xl" /> {/* icon size bada kiya */}
  </a>
</div>



        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} LibraryWallah. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
