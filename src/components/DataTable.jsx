import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Table2, Search, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';

const DataTable = ({ data, fields }) => {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [filterColumn, setFilterColumn] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const perPage = 20;

  const filteredData = useMemo(() => {
    let result = [...data];

    // Search
    if (search) {
      const lower = search.toLowerCase();
      result = result.filter((row) =>
        fields.some((f) => String(row[f] ?? '').toLowerCase().includes(lower))
      );
    }

    // Filter
    if (filterColumn && filterValue) {
      const lower = filterValue.toLowerCase();
      result = result.filter((row) =>
        String(row[filterColumn] ?? '').toLowerCase().includes(lower)
      );
    }

    // Sort
    if (sortField) {
      result.sort((a, b) => {
        const aVal = a[sortField];
        const bVal = b[sortField];
        if (aVal == null) return 1;
        if (bVal == null) return -1;
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
        }
        const cmp = String(aVal).localeCompare(String(bVal));
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }

    return result;
  }, [data, fields, search, sortField, sortDir, filterColumn, filterValue]);

  const totalPages = Math.ceil(filteredData.length / perPage);
  const pageData = filteredData.slice((page - 1) * perPage, page * perPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(1);
  };

  if (!data || !fields) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2 mb-4">
        <Table2 className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Data Table</h2>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search all columns..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <select
          value={filterColumn}
          onChange={(e) => {
            setFilterColumn(e.target.value);
            setFilterValue('');
            setPage(1);
          }}
          className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Filter column...</option>
          {fields.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
        {filterColumn && (
          <input
            type="text"
            value={filterValue}
            onChange={(e) => {
              setFilterValue(e.target.value);
              setPage(1);
            }}
            placeholder={`Filter ${filterColumn}...`}
            className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-sm text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        )}
      </div>

      {/* Info */}
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Showing {pageData.length} of {filteredData.length} rows (total: {data.length})
      </p>

      {/* Table */}
      <div className="bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-navy-900/50">
                {fields.map((field) => (
                  <th
                    key={field}
                    onClick={() => handleSort(field)}
                    className="px-3 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase whitespace-nowrap cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <div className="flex items-center gap-1">
                      {field}
                      <ArrowUpDown className="w-3 h-3" />
                      {sortField === field && (
                        <span className="text-blue-600">{sortDir === 'asc' ? '↑' : '↓'}</span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
              {pageData.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-50 dark:hover:bg-navy-900/50 transition-colors"
                >
                  {fields.map((field) => (
                    <td
                      key={field}
                      className="px-3 py-2.5 text-gray-700 dark:text-gray-300 whitespace-nowrap"
                    >
                      {row[field] !== null && row[field] !== undefined && row[field] !== '' ? (
                        String(row[field]).slice(0, 25)
                      ) : (
                        <span className="text-red-400 italic text-xs">null</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-white dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded-xl disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-navy-700 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-white dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded-xl disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-navy-700 transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default DataTable;
