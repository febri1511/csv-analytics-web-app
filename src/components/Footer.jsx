import { BarChart3 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-gray-200 dark:border-navy-800 bg-white/50 dark:bg-navy-950/50 backdrop-blur-sm">
      <div className="px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              CSV Analytics Web App
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Built for Data Analysts | Portfolio Project | React + Vite + Tailwind CSS
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
