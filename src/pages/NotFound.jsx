import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 404 Illustration */}
          <div className="mb-8">
            <div className="text-8xl font-bold text-gray-700 mb-4">404</div>
            <div className="w-24 h-24 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
          </div>

          {/* Content */}
          <h1 className="text-3xl font-bold text-gray-100 mb-4">
            Page Not Found
          </h1>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Sorry, we couldn't find the page you're looking for. 
            It might have been moved, deleted, or you entered the wrong URL.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-500/25"
            >
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center px-6 py-3 bg-gray-800/50 border border-gray-700/50 text-gray-300 font-medium rounded-xl hover:bg-gray-700/50 hover:border-gray-600/50 transition-all duration-300 backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </button>
          </div>

          {/* Suggestions */}
          <div className="mt-12 text-left">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">
              You might be looking for:
            </h3>
            <div className="space-y-2">
              <Link
                to="/posts"
                className="block text-blue-400 hover:text-blue-300 hover:underline transition-colors duration-300"
              >
                → Browse all posts
              </Link>
              <Link
                to="/create"
                className="block text-blue-400 hover:text-blue-300 hover:underline transition-colors duration-300"
              >
                → Create a new post
              </Link>
              <Link
                to="/profile"
                className="block text-blue-400 hover:text-blue-300 hover:underline transition-colors duration-300"
              >
                → View your profile
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;