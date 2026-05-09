import { useState, useRef } from 'react';
import { Upload, FileText, Database, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const UploadCSV = ({ onFileUpload, onLoadSample, hasData, fileName }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError('');

    const file = e.dataTransfer.files[0];
    validateAndUpload(file);
  };

  const handleChange = (e) => {
    setError('');
    const file = e.target.files[0];
    if (file) validateAndUpload(file);
  };

  const validateAndUpload = (file) => {
    if (!file) return;
    if (!file.name.endsWith('.csv')) {
      setError('Please upload a valid .csv file');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError('File size must be less than 50MB');
      return;
    }
    onFileUpload(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Upload Your Dataset
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Upload a CSV file to start your data analysis journey
        </p>
      </div>

      {/* Upload Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative cursor-pointer border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
          dragActive
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-[1.02]'
            : 'border-gray-300 dark:border-navy-700 hover:border-blue-400 dark:hover:border-blue-500 bg-gray-50/50 dark:bg-navy-900/30'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleChange}
          className="hidden"
        />
        <div className="flex flex-col items-center gap-4">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${
              dragActive
                ? 'bg-blue-100 dark:bg-blue-900/40'
                : 'bg-gray-100 dark:bg-navy-800'
            }`}
          >
            <Upload
              className={`w-8 h-8 ${
                dragActive ? 'text-blue-600' : 'text-gray-400 dark:text-gray-500'
              }`}
            />
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              {dragActive ? 'Drop your file here' : 'Drag & drop your CSV file'}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              or click to browse (max 50MB)
            </p>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* File info */}
      {hasData && fileName && (
        <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
          <FileText className="w-5 h-5 text-green-600 dark:text-green-400" />
          <span className="text-sm font-medium text-green-700 dark:text-green-300">
            {fileName} loaded successfully
          </span>
        </div>
      )}

      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gray-200 dark:bg-navy-700" />
        <span className="text-sm text-gray-400 dark:text-gray-500">or</span>
        <div className="flex-1 h-px bg-gray-200 dark:bg-navy-700" />
      </div>

      {/* Sample Dataset */}
      <button
        onClick={onLoadSample}
        className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-0.5"
      >
        <Database className="w-5 h-5" />
        <span>Load Sample Dataset (Sales Data - 110 rows)</span>
      </button>

      {/* Features preview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
        {[
          { label: 'Auto EDA', desc: 'Instant analysis' },
          { label: 'Visualizations', desc: 'Smart charts' },
          { label: 'Correlation', desc: 'Heatmap matrix' },
          { label: 'PDF Report', desc: 'Download results' },
        ].map((item) => (
          <div
            key={item.label}
            className="p-3 rounded-xl bg-white dark:bg-navy-900 border border-gray-100 dark:border-navy-800 text-center"
          >
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              {item.label}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default UploadCSV;
