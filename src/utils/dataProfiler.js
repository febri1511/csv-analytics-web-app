/**
 * Detect the data type of a column
 * @param {Array} values - Column values
 * @returns {string} - 'numeric', 'categorical', 'date', 'boolean'
 */
export const detectColumnType = (values) => {
  const nonNullValues = values.filter(
    (v) => v !== null && v !== undefined && v !== ''
  );

  if (nonNullValues.length === 0) return 'categorical';

  // Check boolean
  const boolValues = nonNullValues.filter(
    (v) =>
      v === true ||
      v === false ||
      (typeof v === 'string' &&
        ['true', 'false', 'yes', 'no', '0', '1'].includes(v.toLowerCase()))
  );
  if (boolValues.length === nonNullValues.length) return 'boolean';

  // Check numeric
  const numericValues = nonNullValues.filter(
    (v) => typeof v === 'number' || (!isNaN(Number(v)) && v !== '')
  );
  if (numericValues.length > nonNullValues.length * 0.8) return 'numeric';

  // Check date
  const datePatterns = [
    /^\d{4}-\d{2}-\d{2}$/,
    /^\d{2}\/\d{2}\/\d{4}$/,
    /^\d{2}-\d{2}-\d{4}$/,
    /^\d{4}\/\d{2}\/\d{2}$/,
  ];
  const dateValues = nonNullValues.filter((v) => {
    if (typeof v !== 'string') return false;
    return datePatterns.some((p) => p.test(v)) || !isNaN(Date.parse(v));
  });
  if (dateValues.length > nonNullValues.length * 0.7) return 'date';

  return 'categorical';
};

/**
 * Profile the entire dataset
 * @param {Array} data - Array of objects
 * @param {Array} fields - Column names
 * @returns {Object} - Profile information
 */
export const profileDataset = (data, fields) => {
  const totalRows = data.length;
  const totalColumns = fields.length;

  const columnTypes = {};
  const numericColumns = [];
  const categoricalColumns = [];
  const dateColumns = [];
  const booleanColumns = [];

  fields.forEach((field) => {
    const values = data.map((row) => row[field]);
    const type = detectColumnType(values);
    columnTypes[field] = type;

    switch (type) {
      case 'numeric':
        numericColumns.push(field);
        break;
      case 'date':
        dateColumns.push(field);
        break;
      case 'boolean':
        booleanColumns.push(field);
        break;
      default:
        categoricalColumns.push(field);
    }
  });

  // Missing values
  let totalMissing = 0;
  const missingPerColumn = {};
  fields.forEach((field) => {
    const missing = data.filter(
      (row) => row[field] === null || row[field] === undefined || row[field] === ''
    ).length;
    missingPerColumn[field] = missing;
    totalMissing += missing;
  });

  const totalCells = totalRows * totalColumns;
  const missingPercentage =
    totalCells > 0 ? ((totalMissing / totalCells) * 100).toFixed(2) : 0;

  // Duplicate rows
  const seen = new Set();
  let duplicateRows = 0;
  data.forEach((row) => {
    const key = JSON.stringify(row);
    if (seen.has(key)) {
      duplicateRows++;
    } else {
      seen.add(key);
    }
  });

  return {
    totalRows,
    totalColumns,
    fields,
    columnTypes,
    numericColumns,
    categoricalColumns,
    dateColumns,
    booleanColumns,
    totalMissing,
    missingPercentage: Number(missingPercentage),
    missingPerColumn,
    duplicateRows,
  };
};
