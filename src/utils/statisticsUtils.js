/**
 * Calculate statistics for numeric columns
 * @param {Array} values - Numeric values
 * @returns {Object} - Statistics
 */
export const calculateNumericStats = (values) => {
  const cleanValues = values
    .filter((v) => v !== null && v !== undefined && v !== '' && !isNaN(Number(v)))
    .map(Number);

  if (cleanValues.length === 0) {
    return {
      count: 0,
      missing: values.length,
      mean: 0,
      median: 0,
      min: 0,
      max: 0,
      std: 0,
      variance: 0,
      range: 0,
    };
  }

  const sorted = [...cleanValues].sort((a, b) => a - b);
  const count = cleanValues.length;
  const missing = values.length - count;
  const sum = cleanValues.reduce((a, b) => a + b, 0);
  const mean = sum / count;
  const min = sorted[0];
  const max = sorted[count - 1];
  const range = max - min;

  // Median
  const mid = Math.floor(count / 2);
  const median = count % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

  // Variance and standard deviation
  const squaredDiffs = cleanValues.map((v) => Math.pow(v - mean, 2));
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / (count - 1 || 1);
  const std = Math.sqrt(variance);

  return {
    count,
    missing,
    mean: Number(mean.toFixed(4)),
    median: Number(median.toFixed(4)),
    min: Number(min.toFixed(4)),
    max: Number(max.toFixed(4)),
    std: Number(std.toFixed(4)),
    variance: Number(variance.toFixed(4)),
    range: Number(range.toFixed(4)),
  };
};

/**
 * Calculate statistics for categorical columns
 * @param {Array} values - Categorical values
 * @returns {Object} - Statistics
 */
export const calculateCategoricalStats = (values) => {
  const cleanValues = values.filter(
    (v) => v !== null && v !== undefined && v !== ''
  );
  const missing = values.length - cleanValues.length;

  // Frequency count
  const frequency = {};
  cleanValues.forEach((v) => {
    const key = String(v);
    frequency[key] = (frequency[key] || 0) + 1;
  });

  const uniqueValues = Object.keys(frequency).length;

  // Most frequent
  let mostFrequent = '';
  let maxFreq = 0;
  Object.entries(frequency).forEach(([key, count]) => {
    if (count > maxFreq) {
      mostFrequent = key;
      maxFreq = count;
    }
  });

  // Sort frequency by count
  const sortedFrequency = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([value, count]) => ({ value, count }));

  return {
    count: cleanValues.length,
    missing,
    uniqueValues,
    mostFrequent,
    mostFrequentCount: maxFreq,
    frequency: sortedFrequency,
  };
};

/**
 * Get all statistics for the dataset
 * @param {Array} data - Dataset
 * @param {Object} profile - Dataset profile
 * @returns {Object} - All statistics
 */
export const getAllStatistics = (data, profile) => {
  const numericStats = {};
  const categoricalStats = {};

  profile.numericColumns.forEach((col) => {
    const values = data.map((row) => row[col]);
    numericStats[col] = calculateNumericStats(values);
  });

  profile.categoricalColumns.forEach((col) => {
    const values = data.map((row) => row[col]);
    categoricalStats[col] = calculateCategoricalStats(values);
  });

  return { numericStats, categoricalStats };
};
