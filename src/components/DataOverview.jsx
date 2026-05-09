import { motion } from 'framer-motion';
import { Info, Hash, Type, Calendar, ToggleLeft } from 'lucide-react';

const typeIcons = {
  numeric: Hash,
  categorical: Type,
  date: Calendar,
  boolean: ToggleLeft,
};

const typeColors = {
  numeric: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  categorical: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
  date: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  boolean: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
};

const DataOverview = ({ profile, data }) => {
  if (!profile) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Info className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Data Overview
        </h2>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">Numeric</p>
          <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
            {profile.numericColumns.length}
          </p>
        </div>
        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
          <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">Categorical</p>
          <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
            {profile.categoricalColumns.length}
          </p>
        </div>
        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
          <p className="text-xs text-green-600 dark:text-green-400 font-medium">Date</p>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">
            {profile.dateColumns.length}
          </p>
        </div>
        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
          <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">Boolean</p>
          <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">
            {profile.booleanColumns.length}
          </p>
        </div>
      </div>

      {/* Column Types Table */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-navy-800">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Column Details
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-navy-900/50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                  Column
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                  Missing
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                  Sample
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
              {profile.fields.map((field) => {
                const type = profile.columnTypes[field];
                const Icon = typeIcons[type] || Type;
                const missing = profile.missingPerColumn[field] || 0;
                const sample = data[0] ? String(data[0][field] ?? 'null').slice(0, 30) : '';

                return (
                  <tr
                    key={field}
                    className="hover:bg-gray-50 dark:hover:bg-navy-900/50 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                      {field}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${typeColors[type]}`}
                      >
                        <Icon className="w-3 h-3" />
                        {type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-medium ${
                          missing > 0
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-green-600 dark:text-green-400'
                        }`}
                      >
                        {missing} ({((missing / profile.totalRows) * 100).toFixed(1)}%)
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-400 font-mono text-xs">
                      {sample}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Data Preview */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-navy-800">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Data Preview (First 5 rows)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 dark:bg-navy-900/50">
                {profile.fields.map((field) => (
                  <th
                    key={field}
                    className="px-3 py-2 text-left font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap"
                  >
                    {field}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
              {data.slice(0, 5).map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-navy-900/50">
                  {profile.fields.map((field) => (
                    <td
                      key={field}
                      className="px-3 py-2 text-gray-700 dark:text-gray-300 whitespace-nowrap"
                    >
                      {row[field] !== null && row[field] !== undefined
                        ? String(row[field]).slice(0, 20)
                        : (<span className="text-red-400 italic">null</span>)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default DataOverview;
