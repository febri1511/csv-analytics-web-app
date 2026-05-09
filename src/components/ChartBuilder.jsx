import { useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart as PieIcon, Settings2 } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { CHART_COLORS, createHistogramData, createFrequencyData } from '../utils/chartUtils';

const ChartBuilder = ({ data, profile, recommendations }) => {
  const [chartType, setChartType] = useState('bar');
  const [xColumn, setXColumn] = useState('');
  const [yColumn, setYColumn] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  if (!profile || !data) return null;

  const allColumns = profile.fields;

  const getCustomChartData = () => {
    if (!xColumn) return [];

    if (chartType === 'pie' || (chartType === 'bar' && !yColumn)) {
      return createFrequencyData(data, xColumn);
    }

    if (chartType === 'bar' && yColumn) {
      return createHistogramData(data, yColumn);
    }

    if (chartType === 'scatter' && xColumn && yColumn) {
      return data
        .filter((r) => r[xColumn] != null && r[yColumn] != null)
        .slice(0, 200)
        .map((r) => ({ x: Number(r[xColumn]), y: Number(r[yColumn]) }));
    }

    if (chartType === 'line' && xColumn && yColumn) {
      return data
        .filter((r) => r[xColumn] != null && r[yColumn] != null)
        .slice(0, 50)
        .map((r) => ({ [xColumn]: r[xColumn], [yColumn]: Number(r[yColumn]) }));
    }

    return createFrequencyData(data, xColumn);
  };

  const renderRecommendedChart = (rec, index) => {
    if (!rec.data || rec.data.length === 0) return null;

    return (
      <div
        key={index}
        className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 p-4"
      >
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          {rec.title}
        </h4>
        <ResponsiveContainer width="100%" height={250}>
          {rec.type === 'bar' ? (
            <BarChart data={rec.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={rec.xKey || 'value'} tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }}
              />
              <Bar dataKey={rec.yKey || 'count'} radius={[4, 4, 0, 0]}>
                {rec.data.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          ) : rec.type === 'pie' ? (
            <PieChart>
              <Pie
                data={rec.data}
                dataKey={rec.dataKey || 'count'}
                nameKey={rec.nameKey || 'value'}
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {rec.data.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          ) : rec.type === 'scatter' ? (
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={rec.xKey} name={rec.xKey} tick={{ fontSize: 10 }} />
              <YAxis dataKey={rec.yKey} name={rec.yKey} tick={{ fontSize: 10 }} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={rec.data} fill="#4263eb" />
            </ScatterChart>
          ) : (
            <LineChart data={rec.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={rec.xKey} tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }}
              />
              <Line
                type="monotone"
                dataKey={rec.yKey}
                stroke="#4263eb"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    );
  };

  const renderCustomChart = () => {
    const chartData = getCustomChartData();
    if (chartData.length === 0) return null;

    return (
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 p-4">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Custom Chart: {xColumn} {yColumn ? `vs ${yColumn}` : ''}
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          {chartType === 'bar' ? (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={yColumn ? 'value' : 'value'} tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          ) : chartType === 'line' ? (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={xColumn} tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }} />
              <Line type="monotone" dataKey={yColumn} stroke="#4263eb" strokeWidth={2} />
            </LineChart>
          ) : chartType === 'pie' ? (
            <PieChart>
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="value"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {chartData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          ) : (
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="x" name={xColumn} tick={{ fontSize: 10 }} />
              <YAxis dataKey="y" name={yColumn} tick={{ fontSize: 10 }} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={chartData} fill="#4263eb" />
            </ScatterChart>
          )}
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <PieIcon className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Data Visualization
          </h2>
        </div>
        <button
          onClick={() => setShowCustom(!showCustom)}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
        >
          <Settings2 className="w-4 h-4" />
          Custom Chart
        </button>
      </div>

      {/* Custom Chart Builder */}
      {showCustom && (
        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 p-4 space-y-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Build Your Chart
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                Chart Type
              </label>
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="bar">Bar Chart</option>
                <option value="line">Line Chart</option>
                <option value="pie">Pie Chart</option>
                <option value="scatter">Scatter Plot</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                X Column
              </label>
              <select
                value={xColumn}
                onChange={(e) => setXColumn(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select column</option>
                {allColumns.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                Y Column (optional)
              </label>
              <select
                value={yColumn}
                onChange={(e) => setYColumn(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select column</option>
                {allColumns.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {xColumn && renderCustomChart()}
        </div>
      )}

      {/* Auto-generated Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {recommendations &&
          recommendations.slice(0, 6).map((rec, index) => renderRecommendedChart(rec, index))}
      </div>
    </motion.div>
  );
};

export default ChartBuilder;
