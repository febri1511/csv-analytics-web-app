import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trash2, Replace, CheckCircle } from 'lucide-react';
import {
  removeDuplicates,
  removeRowsWithMissing,
  fillNumericWithMean,
  fillCategoricalWithMode,
} from '../utils/cleaningUtils';

const CleaningTools = ({ data, fields, profile, onDataCleaned }) => {
  const [results, setResults] = useState([]);

  if (!data || !profile) return null;

  const addResult = (message) => {
    setResults((prev) => [{ message, time: new Date().toLocaleTimeString() }, ...prev]);
  };

  const handleRemoveDuplicates = () => {
    const { data: cleaned, removed } = removeDuplicates(data);
    if (removed > 0) {
      onDataCleaned(cleaned);
      addResult(`Removed ${removed} duplicate rows. Dataset now has ${cleaned.length} rows.`);
    } else {
      addResult('No duplicate rows found.');
    }
  };

  const handleRemoveMissing = () => {
    const { data: cleaned, removed } = removeRowsWithMissing(data, fields);
    if (removed > 0) {
      onDataCleaned(cleaned);
      addResult(`Removed ${removed} rows with missing values. Dataset now has ${cleaned.length} rows.`);
    } else {
      addResult('No rows with missing values found.');
    }
  };

  const handleFillNumeric = () => {
    const { data: cleaned, filled } = fillNumericWithMean(data, profile.numericColumns);
    if (filled > 0) {
      onDataCleaned(cleaned);
      addResult(`Filled ${filled} missing numeric values with column means.`);
    } else {
      addResult('No missing numeric values to fill.');
    }
  };

  const handleFillCategorical = () => {
    const { data: cleaned, filled } = fillCategoricalWithMode(data, profile.categoricalColumns);
    if (filled > 0) {
      onDataCleaned(cleaned);
      addResult(`Filled ${filled} missing categorical values with column modes.`);
    } else {
      addResult('No missing categorical values to fill.');
    }
  };

  const tools = [
    {
      label: 'Remove Duplicates',
      desc: `Remove ${profile.duplicateRows} duplicate rows`,
      icon: Trash2,
      color: 'from-red-500 to-pink-500',
      hoverColor: 'hover:border-red-200 dark:hover:border-red-800',
      action: handleRemoveDuplicates,
      disabled: profile.duplicateRows === 0,
    },
    {
      label: 'Remove Missing Rows',
      desc: 'Remove all rows with any missing value',
      icon: Trash2,
      color: 'from-amber-500 to-orange-500',
      hoverColor: 'hover:border-amber-200 dark:hover:border-amber-800',
      action: handleRemoveMissing,
      disabled: profile.totalMissing === 0,
    },
    {
      label: 'Fill Numeric (Mean)',
      desc: 'Fill missing numeric values with column mean',
      icon: Replace,
      color: 'from-blue-500 to-indigo-500',
      hoverColor: 'hover:border-blue-200 dark:hover:border-blue-800',
      action: handleFillNumeric,
      disabled: profile.numericColumns.length === 0,
    },
    {
      label: 'Fill Categorical (Mode)',
      desc: 'Fill missing categorical values with most frequent',
      icon: Replace,
      color: 'from-purple-500 to-violet-500',
      hoverColor: 'hover:border-purple-200 dark:hover:border-purple-800',
      action: handleFillCategorical,
      disabled: profile.categoricalColumns.length === 0,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-purple-600" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Data Cleaning Tools
        </h2>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Apply quick data cleaning operations. Changes will update your analysis automatically.
      </p>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.label}
              onClick={tool.action}
              disabled={tool.disabled}
              className={`relative p-5 bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 ${tool.hoverColor} hover:shadow-lg transition-all duration-300 text-left disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-3 shadow-lg`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                {tool.label}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{tool.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Results Log */}
      {results.length > 0 && (
        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 p-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Cleaning Log
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {results.map((result, index) => (
              <div
                key={index}
                className="flex items-start gap-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg"
              >
                <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-green-700 dark:text-green-300">{result.message}</p>
                  <p className="text-xs text-green-500 dark:text-green-500">{result.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CleaningTools;
