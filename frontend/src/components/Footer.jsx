import React from 'react';
import { FileText, Shield, Mail, Heart, ExternalLink } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'About',
      links: [
        { name: 'How it works', href: '#' },
        { name: 'Our mission', href: '#' },
        { name: 'Success stories', href: '#' },
        { name: 'Community guidelines', href: '#' }
      ]
    },
    {
      title: 'Safety & Disclaimer',
      links: [
        { name: 'Safety tips', href: '#' },
        { name: 'Privacy policy', href: '#' },
        { name: 'Terms of service', href: '#' },
        { name: 'Report abuse', href: '#' }
      ]
    },
    {
      title: 'Contact',
      links: [
        { name: 'Help center', href: '#' },
        { name: 'Contact support', href: '#' },
        { name: 'Feedback', href: '#' },
        { name: 'Partner with us', href: '#' }
      ]
    }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-body font-semibold text-white">
                DocFinder CI
              </h3>
            </div>
            <p className="text-sm font-body text-gray-400 leading-relaxed">
              Connecting communities in Côte d'Ivoire to help reunite lost documents with their owners. 
              Together, we make document recovery simple and secure.
            </p>
            <div className="flex items-center space-x-2 text-sm font-body text-gray-400">
              <Shield className="w-4 h-4" />
              <span>Secure & Trusted</span>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h4 className="text-sm font-body font-semibold text-white uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm font-body text-gray-400 hover:text-brand-primary transition-colors duration-200 flex items-center space-x-1"
                    >
                      <span>{link.name}</span>
                      {link.name.includes('Report') && <ExternalLink className="w-3 h-3" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Donate Section */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-3">
              <Heart className="w-5 h-5 text-red-500" />
              <div>
                <h4 className="text-sm font-body font-semibold text-white">
                  Support Our Mission
                </h4>
                <p className="text-xs font-body text-gray-400">
                  Help us keep this service free for everyone
                </p>
              </div>
            </div>
            <button className="bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium px-6 py-2 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-brand-primary/20">
              <Heart className="w-4 h-4 mr-2 inline" />
              Donate
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-xs font-body text-gray-400">
              <span>© 2024 DocFinder CI. All rights reserved.</span>
              <span>Made with ❤️ in Côte d'Ivoire</span>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="mailto:support@docfinder.ci"
                className="text-gray-400 hover:text-brand-primary transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-gray-800 rounded-lg">
          <p className="text-xs font-body text-gray-400 leading-relaxed">
            <strong className="text-gray-300">Important:</strong> Always verify the identity of individuals before sharing personal information or meeting in person. 
            DocFinder CI is a platform to facilitate connections but cannot guarantee the authenticity of all listings. 
            Meet in public places and trust your instincts for your safety.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;