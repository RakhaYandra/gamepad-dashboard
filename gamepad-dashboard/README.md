# Gaming Controller Analytics Dashboard 🎮

[![React](https://img.shields.io/badge/React-19.1.0-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.8-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.11-38B2AC.svg)](https://tailwindcss.com/)

A modern gaming controller analytics dashboard built with **Component-Based Architecture** to provide deep insights into gaming hardware performance through interactive and easy-to-understand data visualizations.

![Dashboard Preview](https://via.placeholder.com/800x400/1a202c/ffffff?text=Gaming+Controller+Dashboard)

## ✨ Key Features

### 📊 **Comprehensive Data Analysis**

- **Real-time Metrics**: KPI dashboard with 4 main metrics
- **Interactive Charts**: Visualization of polling rate, input lag, and platform compatibility
- **Smart Filtering**: Advanced filters based on platform, layout, and hardware features
- **Comparative Analysis**: Performance comparison between controllers

### 🎨 **Modern UI/UX Design**

- **Glass-morphism Effects**: Modern transparent and blur effects
- **Smooth Animations**: Seamless transitions and animations
- **Dark Theme**: Eye-friendly dark theme
- **Responsive Design**: Optimal display on all screen sizes

### 🏗️ **Component-Based Architecture**

```
src/
├── components/           # Reusable UI components
│   ├── ChartWrapper/     # Chart container component
│   ├── ControllerTable/  # Data table component
│   ├── DataSummary.jsx   # Summary statistics component
│   ├── Grid/             # Grid layout component
│   ├── PlatformCompatibility/ # Platform support component
│   ├── PlatformStats/    # Platform statistics component
│   ├── Section/          # Section layout component
│   ├── SimpleCharts/     # Basic chart components
│   ├── SimpleFilterPanel/ # Filter controls component
│   └── StatCard/         # KPI card component
├── types/               # TypeScript type definitions
│   └── gamepad.ts       # Gamepad interface definitions
├── utils/               # Utility functions
│   └── dataProcessing.ts # Data processing utilities
├── assets/              # Static assets
├── App.jsx              # Main application component
├── App.module.css       # Application styles
├── gamepad_data.json    # Controller dataset
├── index.css            # Global styles
├── main.jsx             # Application entry point
└── verifyData.js        # Data validation utility
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Modern web browser

### Installation

```bash
# Clone repository
git clone <repository-url>
cd gamepad-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🏛️ Component-Based Architecture

### 1. **Atomic Design Principles**

- **Atoms**: Button, Input, Icon, Badge
- **Molecules**: Card, Tooltip, SearchBox, FilterDropdown
- **Organisms**: KPIGrid, ChartContainer, FilterPanel
- **Templates**: DashboardLayout, ChartLayout
- **Pages**: Dashboard

### 2. **Smart vs Dumb Components**

- **Smart Components**: Manage state and business logic
- **Dumb Components**: Only receive props and display UI

### 3. **Composition Pattern**

```typescript
// Example of composition usage
<DashboardLayout>
  <Header />
  <KPISection metrics={kpiData} />
  <AnalyticsSection>
    <ChartGrid>
      <PerformanceChart data={chartData} />
      <PlatformChart data={platformData} />
    </ChartGrid>
  </AnalyticsSection>
  <DataTable data={filteredData} />
</DashboardLayout>
```

## 📈 Dashboard Components

### **KPI Metrics Cards**

- Total Controllers
- Average Polling Rate
- Average Input Lag
- Hall Effect Percentage

### **Interactive Charts**

- **Polling Rate Chart**: Bar chart for polling rate performance
- **Input Lag Analysis**: Latency visualization
- **Platform Compatibility**: Cross-platform compatibility
- **Feature Distribution**: Hardware feature distribution

### **Smart Filters**

- Platform selector
- Layout type filter
- Hardware feature toggles
- Performance range sliders

## 🎨 Design System

### **Color Palette**

```css
/* Primary Colors */
--blue-500: #3b82f6; /* Primary actions */
--purple-600: #9333ea; /* Secondary accents */
--green-500: #10b981; /* Success states */
--yellow-500: #f59e0b; /* Warning states */
--red-500: #ef4444; /* Error states */

/* Background Gradients */
--bg-gradient: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
--card-bg: rgba(255, 255, 255, 0.95);
```

### **Typography**

- **Font Family**: Inter, system-ui
- **Headings**: Bold weights with gradient effects
- **Body**: Regular weight for readability
- **Code**: Monospace for technical data

### **Spacing & Layout**

- **Grid System**: CSS Grid and Flexbox
- **Spacing Scale**: 4px base unit (0.25rem increments)
- **Border Radius**: 8px, 12px, 16px for various components

## 🔧 Development Configuration

### ESLint Configuration

```js
export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

### React Plugin Configuration

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      reactX.configs["recommended-typescript"],
      reactDom.configs.recommended,
    ],
  },
]);
```

## 📊 Data Sources

This dashboard analyzes data obtained from the **GAMEPAD v1.3 spreadsheet** sourced from the **Console forum** on **Discord GTID**. The comprehensive dataset includes:

- **Controller Performance Metrics**: Polling rate, input lag, response time
- **Hardware Features**: Hall effect sensors, gyroscope, trigger technology
- **Platform Compatibility**: PS5, Xbox, PC, Nintendo Switch, Mobile
- **Build Quality**: Button types, layout variations, connectivity options

_Data is continuously updated based on community contributions and testing from the Discord GTID Console forum._

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

### Environment Variables

```env
VITE_API_URL=your_api_endpoint
VITE_ANALYTICS_ID=your_analytics_id
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🙏 Acknowledgments

- [Recharts](https://recharts.org/) for data visualization
- [Lucide React](https://lucide.dev/) for icon set
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vite](https://vitejs.dev/) for modern build tooling
- **Discord GTID Console Forum** for providing the GAMEPAD v1.3 dataset

---

**Built with ❤️ for the gaming community**

_This dashboard is designed to help gamers make better decisions when choosing gaming controllers based on accurate performance data and in-depth analysis from the Discord GTID community._
