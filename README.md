# JavaScript Dashboard Samples — MindFusion JsPack

<p align="center">
  <a href="https://mindfusion.dev/javascript-pack.html">
    <img src="https://img.shields.io/badge/MindFusion-JsPack-blue.svg" alt="MindFusion JsPack" />
  </a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript">
    <img src="https://img.shields.io/badge/Language-Pure%20JavaScript-yellow.svg" alt="JavaScript" />
  </a>
  <a href="https://mindfusion.eu/buy-javascript-pack.html">
    <img src="https://img.shields.io/badge/License-MindFusion%20Trial%20%2F%20Commercial-brightgreen.svg" alt="License" />
  </a>
  <a href="https://www.npmjs.com/package/@mindfusion/pack">
    <img src="https://img.shields.io/badge/npm-@mindfusion/pack-red.svg" alt="npm" />
  </a>
</p>

<p align="center">
  A collection of modern, enterprise-grade web dashboards built with pure client-side JavaScript using the <b><a href="https://mindfusion.dev/javascript-pack.html">MindFusion JavaScript Pack</a></b>.
</p>

<p align="center">
  <a href="https://mindfusion.dev/javascript-demo.html?sample=ExecutiveBI">
    <img src="src/assets/screenshots/Dashboards/ExecutiveBI.png" width="900" alt="Executive Summary Business Intelligence Dashboard" style="border-radius: 12px; box-shadow: 0 12px 40px rgba(0,0,0,0.15);" />
  </a>
</p>

<p align="center">
  <i>Seamlessly integrate <b>virtualized data grids</b>, <b>interactive multi-series charts</b>, <b>live telemetry gauges</b>, and <b>interactive diagrams</b> into unified, real-time analytics consoles — with zero backend dependencies, rendering datasets of 10,000+ rows smoothly at 60fps.</i>
</p>

---

## Quick Start

Run the demo samples locally in seconds:

```bash
# Clone the repository
git clone https://github.com/MindFusion/JavaScript-Dashboard-Samples.git
cd JavaScript-Dashboard-Samples

# Install lightweight static server
npm install

# Launch interactive portal in your default browser
npm start
```

Or simply open `src/index.html` directly in any modern web browser. **Note:** some of the samples require a server connection for part of the functionality.

---

## Visual Showcase & Live Samples

| [Executive Summary BI](src/samples/ExecutiveBI.html) | [Supply Chain & Operations](src/samples/Operations.html) |
| :---: | :---: |
| [![Executive Summary BI](src/assets/screenshots/Dashboards/ExecutiveBI.png)](src/samples/ExecutiveBI.html) | [![Operations & Inventory](src/assets/screenshots/Dashboards/Operations.png)](src/samples/Operations.html) |
| **KPI Scorecards &bull; Profit Distribution &bull; Audit Ledger**<br><sub>Corporate performance dashboard with double-row KPI cards, regional growth trends, profit distribution charts, and a real-time audit ledger.</sub> | **10k Virtual Rows &bull; Instant Search &bull; Fulfillment Gauges**<br><sub>Control for warehouse stock levels and logistics tracking 10,000+ items with instant text search, multi-column sorting, and fulfillment gauges.</sub> |

| [Smart Manufacturing Telemetry](src/samples/Manufacturing.html) | [Santa's Operations Control Dashboard](src/samples/SantasDashboard.html) |
| :---: | :---: |
| [![Smart Manufacturing Telemetry](src/assets/screenshots/Dashboards/Manufacturing.png)](src/samples/Manufacturing.html) | [![Santa's Operations Control Dashboard](src/assets/screenshots/Dashboards/SantasOperations.png)](src/samples/SantasDashboard.html) |
| **Animated Radar Array &bull; Analog Clock &bull; Industrial QC**<br><sub>Industrial IoT dashboard featuring an animated radar sensor array, production assembly lines, digital twin analog clock, and live quality control grid.</sub> | **Route Diagram &bull; Live Telemetry &bull; Mach Speedometer**<br><sub>Tracking for global delivery routes, gift dispatch counters, mach speed gauges, toy workshop funnels, and an IT audit of the Naughty & Nice list.</sub> |

| [Venture Capital Portfolio](src/samples/VentureCapital.html) | [Cloud Infrastructure Performance](src/samples/Performance.html) |
| :---: | :---: |
| [![Venture Capital Portfolio](src/assets/screenshots/Dashboards/VentureCapital.png)](src/samples/VentureCapital.html) | [![Cloud Infrastructure Performance](src/assets/screenshots/Dashboards/Performance.png)](src/samples/Performance.html) |
| **Deal Flow Funnel &bull; ARR Multiples &bull; Burn Rates**<br><sub>Investment analytics console tracking fund performance, ARR growth multiples, runway burn rates, deal flow conversion pipelines, and sector allocation charts.</sub> | **CPU Clusters &bull; Bandwidth Curves &bull; Live Health**<br><sub>High-frequency data center telemetry monitoring CPU clusters, network bandwidth, memory consumption, node health, and live log metrics.</sub> |

| [Widget Gallery & Code Catalog](src/samples/Gallery.html) | [Themes & Dynamic Styling Engine](src/samples/Themes.html) |
| :---: | :---: |
| [![Widget Gallery](src/assets/screenshots/Dashboards/Gallery.png)](src/samples/Gallery.html) | [![Themes & Dynamic Styling](src/assets/screenshots/Dashboards/Themes.png)](src/samples/Themes.html) |
| **Responsive Grid &bull; Code Snippets &bull; Edit/View Modes**<br><sub>Comprehensive showcase of all available MindFusion.Dashboards widgets paired with definitions and live View/Edit mode switching.</sub> | **ThemeManager &bull; 12 Color Schemes &bull; Cross-Control**<br><sub>Interactive styling manager illustrating live theme switching across Dashboards, Charting, Diagramming, Scheduling, DataViews Grid, and UI controls.</sub> |

| [Custom Widgets Extensibility](src/samples/CustomWidgets.html) | [Diagram Layout Engine](src/samples/DiagramLayout.html) |
| :---: | :---: |
| [![Custom Widgets Extensibility](src/assets/screenshots/Dashboards/CustomWidgets.png)](src/samples/CustomWidgets.html) | [![Diagram Layout Engine](src/assets/screenshots/Dashboards/DiagramLayout.png)](src/samples/DiagramLayout.html) |
| **Widget Subclassing &bull; Registry API &bull; Custom Palettes**<br><sub>Demonstrates extending the dashboard framework by subclassing DashboardWidget, registering custom widgets in the palette, and arranging them dynamically.</sub> | **Graph Algorithms &bull; Network Topology &bull; Visual Links**<br><sub>Presents dashboard widgets as interactive nodes within a diagram canvas, supporting custom link routing, visual dependencies, and automated graph layout algorithms.</sub> |

---

## Repository Architecture

The project is structured into clean, modular layers separating presentation views, data sources, themes, visual assets, and runtime engines:

```
JavaScript-Dashboard-Samples/
├── LICENSE
├── README.md                       # Project documentation & visual showcase
├── package.json                    # Project configuration & npm start script
│
└── src/
    ├── index.html                  # Launch page with interactive card tiles
    ├── mindfusion_lic.txt          # license file
    │
    ├── samples/                    # All 10 dashboard samples (HTML + JS pairs)
    │   ├── ExecutiveBI.html / .js  # Executive Summary Business Intelligence
    │   ├── Operations.html / .js   # Supply Chain & 10,000-row inventory oversight
    │   ├── VentureCapital.html / .js # VC portfolio, ARR growth & burn rate metrics
    │   ├── Performance.html / .js  # Real-time cloud data center infrastructure
    │   ├── Manufacturing.html / .js# Industrial IoT telemetry with animated radar array
    │   ├── SantasDashboard.html / .js # Mission control with route diagram & live counters
    │   ├── Gallery.html / .js      # Complete widget catalog with live Edit/View modes
    │   ├── Themes.html / .js       # General ThemeManager (12 color schemes)
    │   ├── CustomWidgets.html / .js# Extensibility API: subclassing & custom palettes
    │   └── DiagramLayout.html / .js# Network topology with automated graph layouts
    │
    ├── data/                       # Isolated mock data models & custom data sources
    │   ├── ChartDataSource.js
    │   ├── CustomDataSource.js
    │   ├── MockDataSource.js
    │   ├── operations_data.js
    │   ├── VCMockData.js
    │   ├── participants.js
    │   └── states.js
    │
    ├── assets/                     # Media, icons, and visual branding (no code)
    │   ├── car1.svg
    │   ├── dataflow_logo.png
    │   ├── icons/                  # Grid and navigation glyphs
    │   └── screenshots/Dashboards/ # High-resolution sample preview tiles
    │
    ├── themes/                     # stylesheet files
    │   ├── dashboards/             # standard, dark, light, classic, christmas-night
    │   ├── chart/                  # Isolated scoped stylesheets (dark, light, standard)
    │   ├── grid/                   # DataViews table themes & icons
    │   ├── scheduler/              # Calendar themes & icons
    │   └── ui/                     # Common UI controls & icons
    │
    ├── scripts/                    # MindFusion JavaScript library scripts
    └── common/                     # Shared showcase shell chrome (samples.css, samples.js)
```

---

## Key Technical Highlights

* **High-Performance Virtual Scrolling**: DataViews Grid renders only the visible rows in the viewport, maintaining 60fps performance even when scrolling through datasets of tens of thousands of rows.
* **Responsive Multi-Level Layout**: Dashboards dynamically adapt from wide multi-monitor executive wallboards down to compact laptops without clipping gauges or charts.
* **Unified Cross-Control Theming**: Managed centrally via `MindFusion.Controls.ThemeManager.currentTheme`, cascading stylesheets automatically across grids, charts, calendars, gauges, and diagrams.
* **Extensibility by Design**: Subclass `Dashboards.DashboardWidget` to wrap any bespoke DOM widget, chart type, or Web Component into the drag-and-drop dashboard canvas.
* **Zero External Dependencies**: Pure client-side JavaScript that integrates seamlessly with vanilla HTML/JS, React, Angular, Vue, or any web framework.

---

## License & Commercial Support

The MindFusion JavaScript Pack is available under commercial licenses with free trial.
* Visit the [MindFusion JavaScript Dashboard Library Homepage](https://mindfusion.eu/javascript-dashboard.html) to explore documentation and full API references.
* Visit the [MindFusion JavaScript Pack Buy Page](https://mindfusion.eu/buy-javascript-pack.html) for licensing terms, maintenance, and enterprise support.
