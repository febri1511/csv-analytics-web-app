import Papa from 'papaparse';

/**
 * Parse a CSV file using PapaParse
 * @param {File} file - The CSV file to parse
 * @returns {Promise} - Resolves with parsed data
 */
export const parseCSVFile = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file provided'));
      return;
    }

    if (!file.name.endsWith('.csv')) {
      reject(new Error('Invalid file format. Please upload a .csv file'));
      return;
    }

    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0 && results.data.length === 0) {
          reject(new Error('Failed to parse CSV file. Please check the format.'));
          return;
        }
        if (results.data.length === 0) {
          reject(new Error('The CSV file is empty.'));
          return;
        }
        resolve({
          data: results.data,
          fields: results.meta.fields || [],
          errors: results.errors,
        });
      },
      error: (error) => {
        reject(new Error(`Parse error: ${error.message}`));
      },
    });
  });
};

/**
 * Parse CSV from string
 * @param {string} csvString - CSV content as string
 * @returns {Object} - Parsed data
 */
export const parseCSVString = (csvString) => {
  const results = Papa.parse(csvString, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
  });
  return {
    data: results.data,
    fields: results.meta.fields || [],
    errors: results.errors,
  };
};

/**
 * Convert data array back to CSV string
 * @param {Array} data - Array of objects
 * @param {Array} fields - Column names
 * @returns {string} - CSV string
 */
export const dataToCSV = (data, fields) => {
  return Papa.unparse(data, { columns: fields });
};
