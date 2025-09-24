import React from 'react';
import { CheckCircle, ArrowLeft, Phone, Mail } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const ThankYouPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const userInfo = location.state?.userInfo || { name: '', phone: '', email: '', grade: '' };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 mx-auto mb-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
          </div>

          {/* Thank You Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Thank You, {userInfo.name}!
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            We've received your information and will contact you soon with your personalized study plan.
          </p>

          {/* User Details Card */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 mb-8 text-left">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Details:</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">
                  <strong>Name:</strong> {userInfo.name}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">
                  <strong>Phone:</strong> {userInfo.phone}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">
                  <strong>Email:</strong> {userInfo.email}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">
                  <strong>Grade:</strong> {userInfo.grade}
                </span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">What's Next?</h3>
            <div className="text-blue-800 dark:text-blue-200 space-y-2">
              <p>• Our team will review your information</p>
              <p>• We'll create a personalized study plan for you</p>
              <p>• You'll receive a call within 24 hours</p>
              <p>• We'll schedule a free demo class if interested</p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="border-t border-gray-200 dark:border-gray-600 pt-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Need Immediate Help?</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:8618197603"
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                <span>Call Us: 8618197603</span>
              </a>
              <a
                href="mailto:info@casclasses.com"
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                <Mail className="w-5 h-5" />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          {/* Back Button */}
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>

          {/* Footer Message */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Thank you for choosing CAS Classes for your educational journey!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPage;


