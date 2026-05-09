import {
  Upload,
  BarChart3,
  Table2,
  PieChart,
  AlertTriangle,
  Grid3X3,
  Lightbulb,
  Download,
  Sparkles,
  Database,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  { id: 'upload', label: 'Upload', icon: Upload },
  { id: 'overview', label: 'Overview', icon: Database },
  { id: 'statistics', label: 'Statistics', icon: BarChart3 },
  { id: 'missing', label: 'Missing Values', icon: AlertTriangle },
  { id: 'charts', label: 'Visualization', icon: PieChart },
  { id: 'correlation', label: 'Correlation', icon: Grid3X3 },
  { id: 'table', label: 'Data Table', icon: Table2 },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
  { id: 'cleaning', label: 'Clean Data', icon: Sparkles },
  { id: 'report', label: 'Report', icon: Download },
];

const Sidebar = ({ activeSection, setActiveSection, hasData }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed bottom-4 right-4 z-50 md:hidden w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-navy-950 border-r border-gray-200 dark:border-navy-800 z-40 transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 h-full overflow-y-auto">
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3 px-3">
            Navigation
          </p>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              const isDisabled = item.id !== 'upload' && !hasData;

              return (
                <button
                  key={item.id}
                  onClick={() => !isDisabled && handleClick(item.id)}
                  disabled={isDisabled}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 shadow-sm'
                      : isDisabled
                      ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-navy-900 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600 dark:text-blue-400' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
