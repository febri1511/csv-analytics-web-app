import { useState, useEffect, useCallback } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import UploadCSV from './components/UploadCSV';
import DashboardCards from './components/DashboardCards';
import DataOverview from './components/DataOverview';
import StatisticsTable from './components/StatisticsTable';
import MissingValueAnalysis from './components/MissingValueAnalysis';
import ChartBuilder from './components/ChartBuilder';
import CorrelationHeatmap from './components/CorrelationHeatmap';
import DataTable from './components/DataTable';
import InsightsPanel from './components/InsightsPanel';
import ReportButtons from './components/ReportButtons';
import CleaningTools from './components/CleaningTools';

import { parseCSVFile } from './utils/csvParser';
import { profileDataset } from './utils/dataProfiler';
import { getAllStatistics } from './utils/statisticsUtils';
import { calculateCorrelationMatrix } from './utils/correlationUtils';
import { getChartRecommendations } from './utils/chartUtils';
import { sampleData, sampleFields } from './data/sampleDataset';
import { generateInsights } from './components/InsightsPanel';

function App() {
  // Dark mode
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Navigation
  const [activeSection, setActiveSection] = useState('upload');

  // Data state
  const [data, setData] = useState(null);
  const [fields, setFields] = useState([]);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);

  // Analysis state
  const [profile, setProfile] = useState(null);
  const [numericStats, setNumericStats] = useState(null);
  const [categoricalStats, setCategoricalStats] = useState(null);
  const [correlationData, setCorrelationData] = useState(null);
  const [chartRecommendations, setChartRecommendations] = useState([]);
  const [insights, setInsights] = useState([]);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Run analysis whenever data changes
  const runAnalysis = useCallback((dataset, fieldList) => {
    if (!dataset || dataset.length === 0) return;

    try {
      // Profile
      const prof = profileDataset(dataset, fieldList);
      setProfile(prof);

      // Statistics
      const stats = getAllStatistics(dataset, prof);
      setNumericStats(stats.numericStats);
      setCategoricalStats(stats.categoricalStats);

      // Correlation
      let corrData = null;
      if (prof.numericColumns.length >= 2) {
        corrData = calculateCorrelationMatrix(dataset, prof.numericColumns);
        setCorrelationData(corrData);
      } else {
        setCorrelationData(null);
      }

      // Chart recommendations
      const recs = getChartRecommendations(prof, dataset);
      setChartRecommendations(recs);

      // Insights
      const insightTexts = generateInsights(prof, stats.numericStats, stats.categoricalStats, corrData);
      setInsights(insightTexts.map((i) => i.text));
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Error during analysis. Please check your data.');
    }
  }, []);

  // Handle file upload
  const handleFileUpload = async (file) => {
    setLoading(true);
    try {
      const result = await parseCSVFile(file);
      setData(result.data);
      setFields(result.fields);
      setFileName(file.name);
      runAnalysis(result.data, result.fields);
      setActiveSection('overview');
      toast.success(`File "${file.name}" loaded successfully! (${result.data.length} rows)`);
    } catch (error) {
      toast.error(error.message || 'Failed to parse file');
    } finally {
      setLoading(false);
    }
  };

  // Handle sample dataset
  const handleLoadSample = () => {
    setLoading(true);
    setTimeout(() => {
      setData(sampleData);
      setFields(sampleFields);
      setFileName('sample_sales_data.csv');
      runAnalysis(sampleData, sampleFields);
      setActiveSection('overview');
      setLoading(false);
      toast.success('Sample dataset loaded! (110 rows, 11 columns)');
    }, 500);
  };

  // Handle data cleaning
  const handleDataCleaned = (cleanedData) => {
    setData(cleanedData);
    runAnalysis(cleanedData, fields);
    toast.success('Data cleaned successfully! Analysis updated.');
  };

  const hasData = data !== null && data.length > 0;

  // Render active section
  const renderSection = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Analyzing your data...</p>
        </div>
      );
    }

    switch (activeSection) {
      case 'upload':
        return (
          <UploadCSV
            onFileUpload={handleFileUpload}
            onLoadSample={handleLoadSample}
            hasData={hasData}
            fileName={fileName}
          />
        );
      case 'overview':
        return (
          <>
            <DashboardCards profile={profile} />
            <DataOverview profile={profile} data={data} />
          </>
        );
      case 'statistics':
        return (
          <StatisticsTable
            numericStats={numericStats}
            categoricalStats={categoricalStats}
          />
        );
      case 'missing':
        return <MissingValueAnalysis profile={profile} />;
      case 'charts':
        return (
          <ChartBuilder
            data={data}
            profile={profile}
            recommendations={chartRecommendations}
          />
        );
      case 'correlation':
        return (
          <CorrelationHeatmap
            correlationData={correlationData}
            numericColumns={profile?.numericColumns || []}
          />
        );
      case 'table':
        return <DataTable data={data} fields={fields} />;
      case 'insights':
        return (
          <InsightsPanel
            profile={profile}
            numericStats={numericStats}
            categoricalStats={categoricalStats}
            correlationData={correlationData}
          />
        );
      case 'cleaning':
        return (
          <CleaningTools
            data={data}
            fields={fields}
            profile={profile}
            onDataCleaned={handleDataCleaned}
          />
        );
      case 'report':
        return (
          <ReportButtons
            data={data}
            fields={fields}
            profile={profile}
            numericStats={numericStats}
            categoricalStats={categoricalStats}
            correlationInsights={correlationData?.insights}
            insights={insights}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-navy-950 transition-colors duration-300">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        hasData={hasData}
      />

      {/* Main Content */}
      <main className="pt-16 md:pl-64 min-h-screen">
        <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
          {renderSection()}
        </div>
        <Footer />
      </main>

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={darkMode ? 'dark' : 'light'}
      />
    </div>
  );
}

export default App;
