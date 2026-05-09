/**
 * Remove duplicate rows from data
 * @param {Array} data - Dataset
 * @returns {Object} - Cleaned data and count of removed rows
 */
export const removeDuplicates = (data) => {
  const seen = new Set();
  const cleaned = [];
  let removed = 0;

  data.forEach((row) => {
    const key = JSON.stringify(row);
    if (!seen.has(key)) {
      seen.add(key);
      cleaned.push(row);
    } else {
      removed++;
    }
  });

  return { data: cleaned, removed };
};

/**
 * Remove rows with any missing values
 * @param {Array} data - Dataset
 * @param {Array} fields - Column names
 * @returns {Object} - Cleaned data and count of removed rows
 */
export const removeRowsWithMissing = (data, fields) => {
  const cleaned = data.filter((row) =>
    fields.every(
      (field) => row[field] !== null && row[field] !== undefined && row[field] !== ''
    )
  );
  return { data: cleaned, removed: data.length - cleaned.length };
};

/**
 * Fill missing numeric values with mean
 * @param {Array} data - Dataset
 * @param {Array} numericColumns - Numeric column names
 * @returns {Object} - Cleaned data and count of filled values
 */
export const fillNumericWithMean = (data, numericColumns) => {
  let filled = 0;
  const means = {};

  numericColumns.forEach((col) => {
    const values = data
      .map((r) => r[col])
      .filter((v) => v !== null && v !== undefined && v !== '' && !isNaN(Number(v)))
      .map(Number);
    means[col] = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0;
  });

  const cleaned = data.map((row) => {
    const newRow = { ...row };
    numericColumns.forEach((col) => {
      if (newRow[col] === null || newRow[col] === undefined || newRow[col] === '') {
        newRow[col] = Number(means[col].toFixed(2));
        filled++;
      }
    });
    return newRow;
  });

  return { data: cleaned, filled };
};

/**
 * Fill missing categorical values with mode
 * @param {Array} data - Dataset
 * @param {Array} categoricalColumns - Categorical column names
 * @returns {Object} - Cleaned data and count of filled values
 */
export const fillCategoricalWithMode = (data, categoricalColumns) => {
  let filled = 0;
  const modes = {};

  categoricalColumns.forEach((col) => {
    const freq = {};
    data.forEach((row) => {
      const val = row[col];
      if (val !== null && val !== undefined && val !== '') {
        freq[String(val)] = (freq[String(val)] || 0) + 1;
      }
    });
    const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
    modes[col] = sorted.length > 0 ? sorted[0][0] : '';
  });

  const cleaned = data.map((row) => {
    const newRow = { ...row };
    categoricalColumns.forEach((col) => {
      if (newRow[col] === null || newRow[col] === undefined || newRow[col] === '') {
        newRow[col] = modes[col];
        filled++;
      }
    });
    return newRow;
  });

  return { data: cleaned, filled };
};
