import { motion } from 'framer-motion';
import { Lightbulb, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const generateInsights = (profile, numericStats, categoricalStats, correlationData) => {
  const insights = [];

  // Basic dataset info
  insights.push({
    type: 'info',
    text: `Dataset memiliki ${profile.totalRows.toLocaleString()} baris dan ${profile.totalColumns} kolom.`,
  });

  // Column types
  insights.push({
    type: 'info',
    text: `Terdapat ${profile.numericColumns.length} kolom numerik dan ${profile.categoricalColumns.length} kolom kategorikal.`,
  });

  // Missing values
  if (profile.totalMissing > 0) {
    insights.push({
      type: 'warning',
      text: `Total ${profile.totalMissing} missing values ditemukan (${profile.missingPercentage}% dari seluruh data).`,
    });

    // Highest missing column
    const missingEntries = Object.entries(profile.missingPerColumn).filter(
      ([, count]) => count > 0
    );
    if (missingEntries.length > 0) {
      const [col, count] = missingEntries.sort((a, b) => b[1] - a[1])[0];
      const pct = ((count / profile.totalRows) * 100).toFixed(1);
      insights.push({
        type: 'warning',
        text: `Kolom "${col}" memiliki missing value tertinggi sebesar ${pct}% (${count} values).`,
      });
    }
  } else {
    insights.push({
      type: 'success',
      text: 'Tidak ada missing values dalam dataset. Data sudah lengkap!',
    });
  }

  // Duplicates
  if (profile.duplicateRows > 0) {
    insights.push({
      type: 'warning',
      text: `Terdapat ${profile.duplicateRows} baris duplikat dalam dataset.`,
    });
  }

  // Numeric stats insights
  if (numericStats && Object.keys(numericStats).length > 0) {
    // Highest mean
    let highestMeanCol = '';
    let highestMean = -Infinity;
    Object.entries(numericStats).forEach(([col, stats]) => {
      if (stats.mean > highestMean) {
        highestMean = stats.mean;
        highestMeanCol = col;
      }
    });
    if (highestMeanCol) {
      insights.push({
        type: 'trend',
        text: `Kolom "${highestMeanCol}" memiliki rata-rata tertinggi (${highestMean.toLocaleString()}).`,
      });
    }

    // Highest variance
    let highestVarCol = '';
    let highestVar = -Infinity;
    Object.entries(numericStats).forEach(([col, stats]) => {
      if (stats.variance > highestVar) {
        highestVar = stats.variance;
        highestVarCol = col;
      }
    });
    if (highestVarCol) {
      insights.push({
        type: 'info',
        text: `Kolom "${highestVarCol}" memiliki variasi data tertinggi (variance: ${highestVar.toLocaleString()}).`,
      });
    }
  }

  // Categorical insights
  if (categoricalStats && Object.keys(categoricalStats).length > 0) {
    Object.entries(categoricalStats).forEach(([col, stats]) => {
      if (stats.uniqueValues <= 3) {
        insights.push({
          type: 'info',
          text: `Kolom "${col}" hanya memiliki ${stats.uniqueValues} nilai unik, dengan "${stats.mostFrequent}" sebagai yang paling sering muncul.`,
        });
      }
    });
  }

  // Correlation insights
  if (correlationData && correlationData.insights) {
    const { highestPositive, highestNegative } = correlationData.insights;
    if (highestPositive.value > 0.5) {
      insights.push({
        type: 'trend',
        text: `Korelasi positif tertinggi ditemukan antara "${highestPositive.cols[0]}" dan "${highestPositive.cols[1]}" (r = ${highestPositive.value}).`,
      });
    }
    if (highestNegative.value < -0.3) {
      insights.push({
        type: 'trend',
        text: `Korelasi negatif tertinggi ditemukan antara "${highestNegative.cols[0]}" dan "${highestNegative.cols[1]}" (r = ${highestNegative.value}).`,
      });
    }
  }

  return insights;
};

const iconMap = {
  info: Lightbulb,
  warning: AlertCircle,
  success: CheckCircle,
  trend: TrendingUp,
};

const colorMap = {
  info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300',
  warning: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300',
  success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300',
  trend: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300',
};

const iconColorMap = {
  info: 'text-blue-600 dark:text-blue-400',
  warning: 'text-amber-600 dark:text-amber-400',
  success: 'text-green-600 dark:text-green-400',
  trend: 'text-purple-600 dark:text-purple-400',
};

const InsightsPanel = ({ profile, numericStats, categoricalStats, correlationData }) => {
  if (!profile) return null;

  const insights = generateInsights(profile, numericStats, categoricalStats, correlationData);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-yellow-500" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          AI-like Insights
        </h2>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Automatically generated insights based on your data analysis.
      </p>

      <div className="space-y-3">
        {insights.map((insight, index) => {
          const Icon = iconMap[insight.type];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`flex items-start gap-3 p-4 rounded-xl border ${colorMap[insight.type]}`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColorMap[insight.type]}`} />
              <p className="text-sm font-medium">{insight.text}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default InsightsPanel;
export { generateInsights };
