import { motion } from 'framer-motion';
import { Grid3X3, Info } from 'lucide-react';

const CorrelationHeatmap = ({ correlationData, numericColumns }) => {
  if (!correlationData || !numericColumns || numericColumns.length < 2) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <Grid3X3 className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
        <p className="text-gray-500 dark:text-gray-400">
          Need at least 2 numeric columns for correlation analysis
        </p>
      </motion.div>
    );
  }

  const { matrix, insights } = correlationData;

  const getColor = (value) => {
    if (value === 1) return 'bg-blue-700 text-white';
    if (value >= 0.7) return 'bg-blue-500 text-white';
    if (value >= 0.4) return 'bg-blue-300 text-blue-900';
    if (value >= 0.1) return 'bg-blue-100 text-blue-700';
    if (value >= -0.1) return 'bg-gray-100 dark:bg-navy-800 text-gray-600 dark:text-gray-400';
    if (value >= -0.4) return 'bg-red-100 text-red-700';
    if (value >= -0.7) return 'bg-red-300 text-red-900';
    return 'bg-red-500 text-white';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Grid3X3 className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Correlation Heatmap
        </h2>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.highestPositive.value > 0 && (
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1">
              Highest Positive
            </p>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              {insights.highestPositive.cols.join(' & ')}
            </p>
            <p className="text-lg font-bold text-blue-800 dark:text-blue-200">
              r = {insights.highestPositive.value}
            </p>
          </div>
        )}
        {insights.highestNegative.value < 0 && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
            <p className="text-xs text-red-600 dark:text-red-400 font-medium mb-1">
              Highest Negative
            </p>
            <p className="text-sm font-semibold text-red-700 dark:text-red-300">
              {insights.highestNegative.cols.join(' & ')}
            </p>
            <p className="text-lg font-bold text-red-800 dark:text-red-200">
              r = {insights.highestNegative.value}
            </p>
          </div>
        )}
        {insights.mostCorrelated.col && (
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <p className="text-xs text-purple-600 dark:text-purple-400 font-medium mb-1">
              Most Correlated Column
            </p>
            <p className="text-sm font-semibold text-purple-700 dark:text-purple-300">
              {insights.mostCorrelated.col}
            </p>
            <p className="text-lg font-bold text-purple-800 dark:text-purple-200">
              avg |r| = {insights.mostCorrelated.avgCorr}
            </p>
          </div>
        )}
      </div>

      {/* Heatmap */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 p-4 overflow-x-auto">
        <div className="min-w-fit">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-xs font-semibold text-gray-500 dark:text-gray-400"></th>
                {numericColumns.map((col) => (
                  <th
                    key={col}
                    className="p-2 text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap"
                    style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)', height: '100px' }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {numericColumns.map((row) => (
                <tr key={row}>
                  <td className="p-2 text-xs font-semibold text-gray-600 dark:text-gray-400 whitespace-nowrap">
                    {row}
                  </td>
                  {numericColumns.map((col) => {
                    const value = matrix[row]?.[col] ?? 0;
                    return (
                      <td key={col} className="p-1">
                        <div
                          className={`w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-lg text-xs font-bold ${getColor(
                            value
                          )} transition-transform hover:scale-110 cursor-default`}
                          title={`${row} vs ${col}: ${value}`}
                        >
                          {value.toFixed(2)}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400">-1.0</span>
          <div className="flex h-4 rounded-full overflow-hidden">
            <div className="w-8 bg-red-500" />
            <div className="w-8 bg-red-300" />
            <div className="w-8 bg-red-100" />
            <div className="w-8 bg-gray-100" />
            <div className="w-8 bg-blue-100" />
            <div className="w-8 bg-blue-300" />
            <div className="w-8 bg-blue-500" />
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">+1.0</span>
        </div>
      </div>

      {/* Insight note */}
      <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-navy-900/50 rounded-xl">
        <Info className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Pearson correlation coefficient (r) measures linear relationship between two variables.
          Values range from -1 (perfect negative) to +1 (perfect positive). Values close to 0
          indicate no linear correlation.
        </p>
      </div>
    </motion.div>
  );
};

export default CorrelationHeatmap;
