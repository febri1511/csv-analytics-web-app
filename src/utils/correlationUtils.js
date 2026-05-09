/**
 * Calculate Pearson correlation coefficient between two arrays
 * @param {Array} x - First array
 * @param {Array} y - Second array
 * @returns {number} - Correlation coefficient
 */
export const pearsonCorrelation = (x, y) => {
  // Filter pairs where both values are valid numbers
  const pairs = [];
  for (let i = 0; i < x.length; i++) {
    const xVal = Number(x[i]);
    const yVal = Number(y[i]);
    if (!isNaN(xVal) && !isNaN(yVal) && x[i] !== null && y[i] !== null && x[i] !== '' && y[i] !== '') {
      pairs.push([xVal, yVal]);
    }
  }

  if (pairs.length < 3) return 0;

  const n = pairs.length;
  const sumX = pairs.reduce((s, p) => s + p[0], 0);
  const sumY = pairs.reduce((s, p) => s + p[1], 0);
  const sumXY = pairs.reduce((s, p) => s + p[0] * p[1], 0);
  const sumX2 = pairs.reduce((s, p) => s + p[0] * p[0], 0);
  const sumY2 = pairs.reduce((s, p) => s + p[1] * p[1], 0);

  const numerator = n * sumXY - sumX * sumY;
  const denominator = Math.sqrt(
    (n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY)
  );

  if (denominator === 0) return 0;
  return numerator / denominator;
};

/**
 * Calculate correlation matrix for all numeric columns
 * @param {Array} data - Dataset
 * @param {Array} numericColumns - Numeric column names
 * @returns {Object} - Correlation matrix and insights
 */
export const calculateCorrelationMatrix = (data, numericColumns) => {
  const matrix = {};
  let highestPositive = { cols: ['', ''], value: -1 };
  let highestNegative = { cols: ['', ''], value: 1 };
  let mostCorrelated = { col: '', avgCorr: 0 };

  numericColumns.forEach((col1) => {
    matrix[col1] = {};
    numericColumns.forEach((col2) => {
      if (col1 === col2) {
        matrix[col1][col2] = 1;
      } else if (matrix[col2] && matrix[col2][col1] !== undefined) {
        matrix[col1][col2] = matrix[col2][col1];
      } else {
        const x = data.map((row) => row[col1]);
        const y = data.map((row) => row[col2]);
        const corr = Number(pearsonCorrelation(x, y).toFixed(4));
        matrix[col1][col2] = corr;

        if (corr > highestPositive.value && corr < 1) {
          highestPositive = { cols: [col1, col2], value: corr };
        }
        if (corr < highestNegative.value) {
          highestNegative = { cols: [col1, col2], value: corr };
        }
      }
    });
  });

  // Find most correlated column
  numericColumns.forEach((col) => {
    const correlations = numericColumns
      .filter((c) => c !== col)
      .map((c) => Math.abs(matrix[col][c]));
    const avg =
      correlations.length > 0
        ? correlations.reduce((a, b) => a + b, 0) / correlations.length
        : 0;
    if (avg > mostCorrelated.avgCorr) {
      mostCorrelated = { col, avgCorr: Number(avg.toFixed(4)) };
    }
  });

  return {
    matrix,
    insights: {
      highestPositive,
      highestNegative,
      mostCorrelated,
    },
  };
};
