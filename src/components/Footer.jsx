import React from 'react'

const Footer = () => {
  return (
    <footer className="w-full bg-[#392B2E]/70 backdrop-blur-md text-white px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Logo & description */}
        <div>
          <div className="flex items-center mb-4">
            <img src="./logo.png" alt="Logo" className="w-12 h-12 mr-2" />
            <span className="text-2xl font-bold">CO-FI</span>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            CO-FI isn't just coffee. It's a pause, recharge, a reconnection.
            Born in Montreal. Inspired by rituals from around the world.
          </p>
        </div>

        {/* Address & hours */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-[#C0AE90]">
            THE CO-FI HOUSE
          </h2>
          <p className="text-sm">12302 BUCKEYE RD CLEVELAND, OH 44120</p>
          <p className="text-sm">(099) 291-7899</p>
          <div className="mt-4">
            <h3 className="text-sm font-semibold">OPEN MONDAY-FRIDAY</h3>
            <p className="text-sm">8am-2pm</p>
          </div>
        </div>

        {/* Navigation links */}
        <div className="flex flex-col space-y-1">
          <a
            href="/"
            className="text-sm hover:text-[#C0AE90] transition-colors"
          >
            Explore Products
          </a>
          <a
            href="/"
            className="text-sm hover:text-[#C0AE90] transition-colors"
          >
            Our Story
          </a>
          <a
            href="/"
            className="text-sm hover:text-[#C0AE90] transition-colors"
          >
            Recipes
          </a>
          <a
            href="/"
            className="text-sm hover:text-[#C0AE90] transition-colors"
          >
            Partners
          </a>
        </div>

        {/* More links */}
        <div className="flex flex-col space-y-1">
          <a
            href="/"
            className="text-sm hover:text-[#C0AE90] transition-colors"
          >
            Blog
          </a>
          <a
            href="/"
            className="text-sm hover:text-[#C0AE90] transition-colors"
          >
            FAQ
          </a>
          <a
            href="/"
            className="text-sm hover:text-[#C0AE90] transition-colors"
          >
            Contacts
          </a>
          <a
            href="/"
            className="text-sm hover:text-[#C0AE90] transition-colors"
          >
            Terms & Policies
          </a>
        </div>
      </div>

      {/* Bottom copyright & social */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between border-t border-white/20 pt-4 text-xs space-y-2 md:space-y-0">
        <span>© 2025 TheCo-Fi House. All Rights Reserved.</span>
        <div className="flex space-x-4">
          <a href="" className="hover:text-[#C0AE90] transition-colors">
            Facebook
          </a>
          <a href="" className="hover:text-[#C0AE90] transition-colors">
            Instagram
          </a>
          <a href="" className="hover:text-[#C0AE90] transition-colors">
            TikTok
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
