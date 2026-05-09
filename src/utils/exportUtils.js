import { saveAs } from 'file-saver';
import { dataToCSV } from './csvParser';

/**
 * Download cleaned CSV
 * @param {Array} data - Dataset
 * @param {Array} fields - Column names
 * @param {string} filename - Output filename
 */
export const downloadCSV = (data, fields, filename = 'cleaned_data.csv') => {
  const csvString = dataToCSV(data, fields);
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, filename);
};

/**
 * Download summary as JSON
 * @param {Object} summary - Summary object
 * @param {string} filename - Output filename
 */
export const downloadJSON = (summary, filename = 'analysis_summary.json') => {
  const jsonString = JSON.stringify(summary, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
  saveAs(blob, filename);
};

/**
 * Create analysis summary object
 * @param {Object} params - Parameters
 * @returns {Object} - Summary
 */
export const createAnalysisSummary = ({
  profile,
  numericStats,
  categoricalStats,
  correlationInsights,
  insights,
}) => {
  return {
    generatedAt: new Date().toISOString(),
    overview: {
      totalRows: profile.totalRows,
      totalColumns: profile.totalColumns,
      numericColumns: profile.numericColumns,
      categoricalColumns: profile.categoricalColumns,
      dateColumns: profile.dateColumns,
      totalMissing: profile.totalMissing,
      missingPercentage: profile.missingPercentage,
      duplicateRows: profile.duplicateRows,
    },
    numericStatistics: numericStats,
    categoricalStatistics: categoricalStats,
    correlationInsights: correlationInsights || null,
    keyInsights: insights || [],
  };
};
