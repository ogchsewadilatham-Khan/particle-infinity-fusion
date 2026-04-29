import * as Icons from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Privacy Policy', href: '/' },
    { label: 'Terms', href: '/' },
  ];

  return (
    <footer className="w-full bg-[#0F3D73] border-t border-blue-800/50 z-10 relative">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-gray-400 text-sm font-normal font-inter tracking-wide">
          &copy; {currentYear} hse-kpi-service. All rights reserved.
        </p>
        <nav className="flex items-center gap-6" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-400 text-sm font-normal font-inter tracking-wide underline-offset-4 hover:underline hover:text-gray-200 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
