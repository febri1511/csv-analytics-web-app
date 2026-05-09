/**
 * Generate chart recommendations based on data profile
 * @param {Object} profile - Dataset profile
 * @param {Array} data - Dataset
 * @returns {Array} - Recommended charts
 */
export const getChartRecommendations = (profile, data) => {
  const recommendations = [];

  // Histogram for numeric columns
  profile.numericColumns.slice(0, 3).forEach((col) => {
    recommendations.push({
      type: 'bar',
      title: `Distribution of ${col}`,
      xKey: col,
      yKey: 'count',
      data: createHistogramData(data, col),
    });
  });

  // Bar chart for categorical columns
  profile.categoricalColumns.slice(0, 3).forEach((col) => {
    recommendations.push({
      type: 'bar',
      title: `${col} Distribution`,
      xKey: 'value',
      yKey: 'count',
      data: createFrequencyData(data, col),
    });
  });

  // Pie chart for categorical with few values
  profile.categoricalColumns.forEach((col) => {
    const uniqueCount = new Set(data.map((r) => r[col]).filter(Boolean)).size;
    if (uniqueCount <= 6 && uniqueCount > 1) {
      recommendations.push({
        type: 'pie',
        title: `${col} Breakdown`,
        dataKey: 'count',
        nameKey: 'value',
        data: createFrequencyData(data, col),
      });
      return;
    }
  });

  // Scatter plot for pairs of numeric columns
  if (profile.numericColumns.length >= 2) {
    const [col1, col2] = profile.numericColumns.slice(0, 2);
    recommendations.push({
      type: 'scatter',
      title: `${col1} vs ${col2}`,
      xKey: col1,
      yKey: col2,
      data: data
        .filter((r) => r[col1] != null && r[col2] != null)
        .slice(0, 200)
        .map((r) => ({ [col1]: Number(r[col1]), [col2]: Number(r[col2]) })),
    });
  }

  // Line chart if date column exists
  if (profile.dateColumns.length > 0 && profile.numericColumns.length > 0) {
    const dateCol = profile.dateColumns[0];
    const numCol = profile.numericColumns[0];
    const sorted = [...data]
      .filter((r) => r[dateCol] && r[numCol] != null)
      .sort((a, b) => new Date(a[dateCol]) - new Date(b[dateCol]))
      .slice(0, 50);

    recommendations.push({
      type: 'line',
      title: `${numCol} over ${dateCol}`,
      xKey: dateCol,
      yKey: numCol,
      data: sorted.map((r) => ({ [dateCol]: r[dateCol], [numCol]: Number(r[numCol]) })),
    });
  }

  return recommendations;
};

/**
 * Create histogram data
 */
export const createHistogramData = (data, column, bins = 10) => {
  const values = data
    .map((r) => Number(r[column]))
    .filter((v) => !isNaN(v));

  if (values.length === 0) return [];

  const min = Math.min(...values);
  const max = Math.max(...values);
  const binWidth = (max - min) / bins || 1;

  const histogram = Array.from({ length: bins }, (_, i) => ({
    value: `${(min + i * binWidth).toFixed(1)}`,
    range: `${(min + i * binWidth).toFixed(1)} - ${(min + (i + 1) * binWidth).toFixed(1)}`,
    count: 0,
  }));

  values.forEach((v) => {
    let idx = Math.floor((v - min) / binWidth);
    if (idx >= bins) idx = bins - 1;
    if (idx < 0) idx = 0;
    histogram[idx].count++;
  });

  return histogram;
};

/**
 * Create frequency data for categorical column
 */
export const createFrequencyData = (data, column) => {
  const freq = {};
  data.forEach((row) => {
    const val = row[column];
    if (val !== null && val !== undefined && val !== '') {
      const key = String(val);
      freq[key] = (freq[key] || 0) + 1;
    }
  });

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([value, count]) => ({ value, count }));
};

/**
 * Colors for charts
 */
export const CHART_COLORS = [
  '#4263eb',
  '#22d3ee',
  '#a78bfa',
  '#f472b6',
  '#34d399',
  '#fbbf24',
  '#f87171',
  '#60a5fa',
  '#818cf8',
  '#fb923c',
];
