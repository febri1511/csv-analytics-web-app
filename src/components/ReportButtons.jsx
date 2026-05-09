import { motion } from 'framer-motion';
import { Download, FileText, FileJson, FileSpreadsheet } from 'lucide-react';
import { generatePDFReport } from '../utils/reportUtils';
import { downloadCSV, downloadJSON, createAnalysisSummary } from '../utils/exportUtils';

const ReportButtons = ({
  data,
  fields,
  profile,
  numericStats,
  categoricalStats,
  correlationInsights,
  insights,
}) => {
  if (!profile || !data) return null;

  const handleDownloadPDF = () => {
    generatePDFReport({
      profile,
      numericStats: numericStats || {},
      categoricalStats: categoricalStats || {},
      correlationInsights,
      insights: insights || [],
    });
  };

  const handleDownloadCSV = () => {
    downloadCSV(data, fields, 'cleaned_data.csv');
  };

  const handleDownloadJSON = () => {
    const summary = createAnalysisSummary({
      profile,
      numericStats: numericStats || {},
      categoricalStats: categoricalStats || {},
      correlationInsights,
      insights: insights || [],
    });
    downloadJSON(summary, 'analysis_summary.json');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Download className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Download Report
        </h2>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Export your analysis results in different formats.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* PDF Report */}
        <button
          onClick={handleDownloadPDF}
          className="group relative overflow-hidden p-6 bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 hover:border-red-200 dark:hover:border-red-800 hover:shadow-lg transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-bl-full" />
          <FileText className="w-8 h-8 text-red-500 mb-3" />
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
            PDF Report
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Complete analysis report with overview, statistics, and insights
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-red-600 dark:text-red-400 group-hover:translate-x-1 transition-transform">
            <Download className="w-3 h-3" />
            Download PDF
          </div>
        </button>

        {/* CSV Export */}
        <button
          onClick={handleDownloadCSV}
          className="group relative overflow-hidden p-6 bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 hover:border-green-200 dark:hover:border-green-800 hover:shadow-lg transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-bl-full" />
          <FileSpreadsheet className="w-8 h-8 text-green-500 mb-3" />
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
            Cleaned CSV
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Download current data as CSV file for further processing
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-green-600 dark:text-green-400 group-hover:translate-x-1 transition-transform">
            <Download className="w-3 h-3" />
            Download CSV
          </div>
        </button>

        {/* JSON Summary */}
        <button
          onClick={handleDownloadJSON}
          className="group relative overflow-hidden p-6 bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-lg transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-bl-full" />
          <FileJson className="w-8 h-8 text-blue-500 mb-3" />
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
            JSON Summary
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Structured analysis summary with all statistics and insights
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
            <Download className="w-3 h-3" />
            Download JSON
          </div>
        </button>
      </div>

      {/* Report Content Info */}
      <div className="bg-gray-50 dark:bg-navy-900/50 rounded-2xl p-4">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          PDF Report Includes:
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {[
            'Dataset Overview',
            'Numeric Statistics',
            'Categorical Statistics',
            'Missing Value Analysis',
            'Correlation Summary',
            'Key Insights',
          ].map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default ReportButtons;
