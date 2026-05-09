# CSV Analytics Web App

A modern, full-featured CSV data analytics web application built for Data Analysts. Upload any CSV file and get instant automated exploratory data analysis (EDA), visualizations, statistical summaries, and downloadable reports.

![CSV Analytics Web App](https://img.shields.io/badge/Status-Production%20Ready-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.1-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-cyan)

## Features

### Core Analytics
- **CSV Upload** - Drag & drop or browse CSV files with validation
- **Auto Data Overview** - Instant dataset profiling (rows, columns, types, missing values, duplicates)
- **Statistical Analysis** - Mean, median, std dev, variance, range for numeric columns; frequency analysis for categorical
- **Missing Value Analysis** - Visual breakdown with bar charts and automated insights
- **Correlation Heatmap** - Pearson correlation matrix with color-coded heatmap
- **Data Visualization** - Auto-generated charts (bar, line, pie, scatter) + custom chart builder
- **Data Table** - Search, filter, sort, and paginate through your data
- **AI-like Insights** - Automatically generated data insights without any AI API

### Tools & Export
- **Data Cleaning** - Remove duplicates, handle missing values (mean/mode imputation)
- **PDF Report** - Download comprehensive analysis report
- **CSV Export** - Download cleaned dataset
- **JSON Summary** - Export structured analysis results

### User Experience
- **Dark/Light Mode** - Toggle with localStorage persistence
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Sample Dataset** - Built-in sales dataset (110 rows) for quick demo
- **Smooth Animations** - Framer Motion transitions
- **Toast Notifications** - Real-time feedback on actions

## Tech Stack

| Category | Technology |
|----------|-----------|
| Frontend | React 18, Vite 5 |
| Styling | Tailwind CSS 3.4 |
| CSV Parsing | PapaParse |
| Visualization | Recharts |
| Animations | Framer Motion |
| Icons | Lucide React |
| PDF Export | jsPDF |
| File Export | file-saver |
| Notifications | React Toastify |

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/febri1511/csv-analytics-web-app.git

# Navigate to project
cd csv-analytics-web-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── assets/              # Static assets
├── components/          # React components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── Footer.jsx
│   ├── UploadCSV.jsx
│   ├── DashboardCards.jsx
│   ├── DataOverview.jsx
│   ├── StatisticsTable.jsx
│   ├── MissingValueAnalysis.jsx
│   ├── ChartBuilder.jsx
│   ├── CorrelationHeatmap.jsx
│   ├── DataTable.jsx
│   ├── InsightsPanel.jsx
│   ├── ReportButtons.jsx
│   └── CleaningTools.jsx
├── data/                # Sample datasets
│   └── sampleDataset.js
├── hooks/               # Custom React hooks
├── layouts/             # Layout components
├── sections/            # Page sections
├── utils/               # Utility functions
│   ├── csvParser.js
│   ├── dataProfiler.js
│   ├── statisticsUtils.js
│   ├── chartUtils.js
│   ├── correlationUtils.js
│   ├── cleaningUtils.js
│   ├── reportUtils.js
│   └── exportUtils.js
├── App.jsx              # Main application
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Use Cases for Data Analysts

1. **Quick EDA** - Upload any CSV and get instant statistical overview
2. **Data Quality Check** - Identify missing values and duplicates
3. **Visual Exploration** - Generate charts without writing code
4. **Correlation Discovery** - Find relationships between variables
5. **Report Generation** - Create PDF reports for stakeholders
6. **Data Cleaning** - Basic imputation and deduplication
7. **Portfolio Demo** - Showcase analytical skills to recruiters

## Screenshots

> Screenshots will be added after deployment

## Deployment

This app is deploy-ready for:
- **Vercel** - `npm run build` and deploy the `dist` folder
- **Netlify** - Connect repo and set build command to `npm run build`
- **GitHub Pages** - Use `vite-plugin-gh-pages` for deployment

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with React + Vite + Tailwind CSS | Perfect for Junior Data Analyst Portfolio
