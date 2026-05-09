import { motion } from 'framer-motion';
import { AlertTriangle, Info } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const MissingValueAnalysis = ({ profile }) => {
  if (!profile) return null;

  const missingData = Object.entries(profile.missingPerColumn)
    .map(([column, count]) => ({
      column,
      count,
      percentage: Number(((count / profile.totalRows) * 100).toFixed(2)),
    }))
    .filter((d) => d.count > 0)
    .sort((a, b) => b.count - a.count);

  const highestMissing = missingData.length > 0 ? missingData[0] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-amber-600" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Missing Value Analysis
        </h2>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
          <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">Total Missing</p>
          <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">
            {profile.totalMissing}
          </p>
        </div>
        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
          <p className="text-xs text-orange-600 dark:text-orange-400 font-medium">Missing %</p>
          <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">
            {profile.missingPercentage}%
          </p>
        </div>
        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
          <p className="text-xs text-red-600 dark:text-red-400 font-medium">Columns Affected</p>
          <p className="text-2xl font-bold text-red-700 dark:text-red-300">
            {missingData.length}
          </p>
        </div>
      </div>

      {/* Insight */}
      {highestMissing && (
        <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Insight
            </p>
            <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
              Column &quot;{highestMissing.column}&quot; has the highest missing value rate at{' '}
              {highestMissing.percentage}% ({highestMissing.count} values missing out of{' '}
              {profile.totalRows} rows).
            </p>
          </div>
        </div>
      )}

      {missingData.length === 0 ? (
        <div className="text-center py-12 bg-green-50 dark:bg-green-900/20 rounded-2xl">
          <p className="text-lg font-semibold text-green-700 dark:text-green-300">
            No missing values found!
          </p>
          <p className="text-sm text-green-600 dark:text-green-400 mt-1">
            Your dataset is complete.
          </p>
        </div>
      ) : (
        <>
          {/* Bar Chart */}
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 p-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Missing Values by Column
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={missingData} margin={{ top: 5, right: 20, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="column"
                  tick={{ fontSize: 11 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  }}
                  formatter={(value, name) => [
                    name === 'count' ? `${value} values` : `${value}%`,
                    name === 'count' ? 'Missing Count' : 'Percentage',
                  ]}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {missingData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index === 0 ? '#ef4444' : index < 3 ? '#f59e0b' : '#6366f1'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 overflow-hidden">
            <div className="p-4 border-b border-gray-100 dark:border-navy-800">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Missing Value Summary
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 dark:bg-navy-900/50">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                      Column
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                      Missing Count
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                      Percentage
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
                  {missingData.map((item) => (
                    <tr
                      key={item.column}
                      className="hover:bg-gray-50 dark:hover:bg-navy-900/50"
                    >
                      <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                        {item.column}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-600 dark:text-gray-400">
                        {item.count}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-600 dark:text-gray-400">
                        {item.percentage}%
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex px-2 py-1 rounded-lg text-xs font-medium ${
                            item.percentage > 20
                              ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                              : item.percentage > 10
                              ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                              : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                          }`}
                        >
                          {item.percentage > 20
                            ? 'High'
                            : item.percentage > 10
                            ? 'Medium'
                            : 'Low'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default MissingValueAnalysis;
