import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white text-purple-400 py-2 mt-8">
      <div className="container mx-auto flex flex-col items-center text-center space-y-3">
        <h2 className="text-lg font-semibold">Explore the World of Books</h2>
        <p className="text-md text-black ">Your gateway to unlimited reading experiences.</p>

        <div className="flex justify-between w-full px-16">
          {/* Follow Us Section */}
          <div className="text-left">
            <h3 className="text-md font-semibold text-purple-400">Follow Us</h3>
            <div className="flex space-x-3 text-sm">
              <a href="#" className="hover:text-yellow-400 transition text-black flex items-center">
                <Facebook size={16} className="mr-1 text-blue-600 " /> Facebook
              </a>
              <a href="#" className="hover:text-yellow-400 transition text-black flex items-center">
                <Twitter size={16} className="mr-1 text-sky-400" /> Twitter
              </a>
              <a href="#" className="hover:text-yellow-400 transition flex text-black items-center">
                <Instagram size={16} className="mr-1  text-pink-500" /> Instagram
              </a>
              <a href="#" className="hover:text-yellow-400 transition text-black flex items-center">
                <Youtube size={16} className="mr-1 text-red-500" /> YouTube
              </a>
            </div>
          </div>

          <div className="flex space-x-10">
            {/* Quick Links Section */}
            <div className="text-right">
              <h3 className="text-md font-semibold text-purple-400">Quick Links</h3>
              <div className="flex flex-col text-sm space-y-1">
                <a href="#" className="hover:text-yellow-400 text-black transition">Home</a>
                <a href="#" className="hover:text-yellow-400  text-black transition">Categories</a>
                <a href="#" className="hover:text-yellow-400  text-black transition">Best Sellers</a>
                <a href="#" className="hover:text-yellow-400 text-black transition">Contact</a>
              </div>
            </div>

            {/* Help Section */}
            <div className="text-right">
              <h3 className="text-md font-semibold text-purple-400">Help</h3>
              <div className="flex flex-col text-sm space-y-1">
                <a href="#" className="hover:text-yellow-400 text-black transition">FAQ</a>
                <a href="#" className="hover:text-yellow-400 text-black transition">Support</a>
                <a href="#" className="hover:text-yellow-400 text-black transition">Privacy Policy</a>
                <a href="#" className="hover:text-yellow-400 text-black transition">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <p className="text-xs mt-2 hover:text-yellow-400 text-purple-400 cursor-pointer">
          &copy; 2024, Made with love ❤️
        </p>
      </div>
    </footer>
  );
}