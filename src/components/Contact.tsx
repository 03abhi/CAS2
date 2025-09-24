import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useDarkMode } from '../contexts/DarkModeContext';

const Contact: React.FC = () => {
  const { isDarkMode } = useDarkMode();

  return (
    <section id="contact" className="py-8 sm:py-12 lg:py-16 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed px-4">
            Get in touch with our team to discuss your goals and create a personalized study plan
          </p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-sm sm:max-w-md lg:max-w-2xl">
            <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl border border-gray-100 dark:border-gray-700 transition-colors duration-300">
              <div className="text-center mb-4 sm:mb-6">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Contact Information
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                  Reach out to us for any questions about our courses and programs
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm">Phone</div>
                    <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                      <a href="tel:8618197603" className="hover:text-blue-600 transition-colors break-all">
                        +91 8618197603
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex-shrink-0">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm">Email</div>
                    <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                      <a href="mailto:info@casclasses.com" className="hover:text-green-600 transition-colors break-all">
                        info@casclasses.com
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-2 sm:space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm">Office</div>
                    <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-tight">1st Floor, CAS Classes, ELV Commercial Center, Whitefield Main Rd, Whitefield, Bengaluru, Karnataka 560066</div>
                    <div className="text-gray-500 dark:text-gray-400 text-xs">Near Whitefield Metro Station</div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="mt-4 sm:mt-6">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg">
                  <div className="h-48 sm:h-56 lg:h-64">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.745!3d12.968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670e67e5d1d%3A0x3b7a92e5d5f5e5e5!2sELV%20Commercial%20Center%2C%20Whitefield%20Main%20Rd%2C%20Whitefield%2C%20Bengaluru%2C%20Karnataka%20560066!5e0!3m2!1sen!2sin!4v1630000000001!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      title="CAS Classes Location - ELV Commercial Center, Whitefield"
                    />
                  </div>
                  <div className="p-2 bg-gray-100 dark:bg-gray-600 text-center">
                    <a
                      href="https://www.google.com/maps/place/ELV+Commercial+Center,+Whitefield+Main+Rd,+Whitefield,+Bengaluru,+Karnataka+560066/@12.968,77.745,17z"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                    >
                      View Larger Map
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Us Button */}
              <div className="mt-3 sm:mt-4 text-center">
                <a
                  href="#hero"
                  className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-xs sm:text-sm w-full sm:w-auto justify-center"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;