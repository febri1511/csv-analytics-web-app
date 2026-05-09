import { motion } from 'framer-motion';
import { Database, Columns3, AlertTriangle, Copy } from 'lucide-react';

const DashboardCards = ({ profile }) => {
  if (!profile) return null;

  const cards = [
    {
      label: 'Total Rows',
      value: profile.totalRows.toLocaleString(),
      icon: Database,
      color: 'from-blue-500 to-blue-600',
      shadow: 'shadow-blue-500/20',
    },
    {
      label: 'Total Columns',
      value: profile.totalColumns,
      icon: Columns3,
      color: 'from-purple-500 to-purple-600',
      shadow: 'shadow-purple-500/20',
    },
    {
      label: 'Missing Values',
      value: `${profile.totalMissing} (${profile.missingPercentage}%)`,
      icon: AlertTriangle,
      color: 'from-amber-500 to-orange-500',
      shadow: 'shadow-amber-500/20',
    },
    {
      label: 'Duplicate Rows',
      value: profile.duplicateRows,
      icon: Copy,
      color: 'from-rose-500 to-pink-500',
      shadow: 'shadow-rose-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative overflow-hidden bg-white dark:bg-navy-900 rounded-2xl p-5 border border-gray-100 dark:border-navy-800 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  {card.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {card.value}
                </p>
              </div>
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg ${card.shadow}`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.color}`} />
          </motion.div>
        );
      })}
    </div>
  );
};

export default DashboardCards;
