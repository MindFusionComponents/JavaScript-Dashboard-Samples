/// <reference path="Scripts/jspack-vsdoc.js" />

var Charting = MindFusion.Charting;
var Controls = Charting.Controls;
var Collections = MindFusion.Common.Collections;
var Drawing = MindFusion.Drawing;
var Dashboards = MindFusion.Dashboards;
var DataViews = MindFusion.DataViews;
var Diagramming = MindFusion.Diagramming;

var dash;
var santaSource = null;
var simulationTimer = null;
var isSimulating = true;

// Widget references
var kpiGifts, kpiCountdown, kpiCookies;
var gaugeSpeed, gaugeEnergy;
var funnel, lineChart, routeMap, gridWidget;

// Core Santa Operations Data Store
var santaDataStore = {
    "kpis": {
        "gifts": 4892145620,
        "countdown": "04h 44m 20s",
        "cookies": 1845920
    },
    "telemetry": {
        "speed": 1840,
        "speedMin": 0,
        "speedMax": 2500,
        "speedTarget": 2000,
        "energy": 88,
        "energyMin": 0,
        "energyMax": 100,
        "energyTarget": 90,
        "nose": 95,
        "noseMin": 0,
        "noseMax": 100
    },
    "funnel": [
        { "stage": "Letters Received", "count": 9500000 },
        { "stage": "Wishes Approved", "count": 8200000 },
        { "stage": "Toys Built", "count": 7000000 },
        { "stage": "Gifts Wrapped", "count": 6100000 },
        { "stage": "Sleigh Loaded", "count": 5300000 }
    ],
    "lettersTrend": [
        { "day": 1, "letters": 45000, "label": "Dec 1" },
        { "day": 5, "letters": 82000, "label": "Dec 5" },
        { "day": 10, "letters": 160000, "label": "Dec 10" },
        { "day": 15, "letters": 340000, "label": "Dec 15" },
        { "day": 18, "letters": 620000, "label": "Dec 18" },
        { "day": 21, "letters": 1250000, "label": "Dec 21" },
        { "day": 23, "letters": 2400000, "label": "Dec 23" },
        { "day": 24, "letters": 4100000, "label": "Dec 24" }
    ],
    "naughtyNice": [
        { "name": "Linus T.", "status": "Nice", "reason": "Maintained Linux kernel with zero holiday tantrums" },
        { "name": "Bobby Tables", "status": "Naughty", "reason": "Dropped production DB at 5:00 PM on Friday" },
        { "name": "Grace H.", "status": "Nice", "reason": "Documented the first real computer bug cleanly" },
        { "name": "Chad Overflow", "status": "Naughty", "reason": "Copied 2011 regex directly into production" },
        { "name": "Ada L.", "status": "Nice", "reason": "Wrote first algorithm before hardware even existed" },
        { "name": "DevOps Dave", "status": "Nice", "reason": "Automated North Pole CI/CD with all green tests" },
        { "name": "Junior Jimmy", "status": "Naughty", "reason": "git push origin main --force right before holiday" },
        { "name": "Sarah SRE", "status": "Nice", "reason": "Kept Santa's sleigh telemetry at 99.999% uptime" },
        { "name": "Phishing Phil", "status": "Naughty", "reason": "Sent fake holiday gift card links to the Elves" },
        { "name": "Margaret H.", "status": "Nice", "reason": "Handcrafted Apollo code that landed Santa safely" }
    ]
};

var countdownSecs = 4 * 3600 + 44 * 60 + 20;

// Custom Data Source for Santa's Operations
class SantaDataSource extends Dashboards.DataSource {
    constructor(id) {
        super(id);
        this.data = santaDataStore;
    }

    async load() {
        return this.data;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    dash = Dashboards.DashboardView.create(document.getElementById("dashboard"));
    dash.theme = "christmas-night";
    dash.mode = Dashboards.DashboardMode.View; // Clean mission control view mode

    santaSource = new SantaDataSource('santa-data');
    dash.dashboard.dataSources.add(santaSource);

    // ========================================================
    // ROW 0: KPI CARDS (colSpan 2, rowSpan 1 each)
    // ========================================================
    
    // Gifts Delivered
    kpiGifts = new Dashboards.KpiWidget();
    kpiGifts.id = "kpiGifts";
    kpiGifts.headerText = "Gifts Delivered";
    kpiGifts.dataSource = 'santa-data';
    kpiGifts.dataPath = 'kpis.gifts';
    kpiGifts.valueFormat = new Intl.NumberFormat("en-US");
    dash.addWidget(kpiGifts, 0, 0, 2, 1);

    // Countdown to Christmas Eve
    kpiCountdown = new Dashboards.KpiWidget();
    kpiCountdown.id = "kpiCountdown";
    kpiCountdown.headerText = "Countdown to Christmas Eve";
    kpiCountdown.dataSource = 'santa-data';
    kpiCountdown.dataPath = 'kpis.countdown';
    dash.addWidget(kpiCountdown, 2, 0, 2, 1);

    // Cookies Eaten
    kpiCookies = new Dashboards.KpiWidget();
    kpiCookies.id = "kpiCookies";
    kpiCookies.headerText = "Cookies Eaten (Global Fuel)";
    kpiCookies.dataSource = 'santa-data';
    kpiCookies.dataPath = 'kpis.cookies';
    kpiCookies.valueFormat = new Intl.NumberFormat("en-US");
    dash.addWidget(kpiCookies, 4, 0, 2, 1);

    // ========================================================
    // ROW 1: TELEMETRY & WORKSHOP PIPELINE
    // ========================================================

    // Sleigh Speed (Circle Gauge)
    gaugeSpeed = new Dashboards.GaugeWidget(Dashboards.GaugeType.Circle);
    gaugeSpeed.id = "gaugeSpeed";
    gaugeSpeed.headerText = "Sleigh Speed (km/h)";
    gaugeSpeed.dataSource = 'santa-data';
    gaugeSpeed.dataPath = 'telemetry';
    gaugeSpeed.valuePath = 'speed';
    gaugeSpeed.minPath = 'speedMin';
    gaugeSpeed.maxPath = 'speedMax';
    gaugeSpeed.targetPath = 'speedTarget';
    dash.addWidget(gaugeSpeed, 0, 1, 1, 2);

    // Reindeer Energy (Horizontal Bar Gauge)
    gaugeEnergy = new Dashboards.GaugeWidget(Dashboards.GaugeType.Semicircle);
    gaugeEnergy.id = "gaugeEnergy";
    gaugeEnergy.headerText = "Reindeer Energy (%)";
    gaugeEnergy.dataSource = 'santa-data';
    gaugeEnergy.dataPath = 'telemetry';
    gaugeEnergy.valuePath = 'energy';
    gaugeEnergy.minPath = 'energyMin';
    gaugeEnergy.maxPath = 'energyMax';
    gaugeEnergy.targetPath = 'energyTarget';
    dash.addWidget(gaugeEnergy, 1, 1, 1, 2);

    // Toy Workshop Pipeline (Funnel Chart)
    funnel = new Dashboards.ChartWidget();
    funnel.id = "funnelChart";
    funnel.chartType = Dashboards.ChartType.Funnel;
    funnel.dataSource = 'santa-data';
    funnel.title = "Toy Workshop Pipeline";
    funnel.showLegend = false;
    funnel.margin = new Drawing.Thickness(20, 0, 20, 0);
    funnel.series = [
        {
            name: 'Workshop Stages',
            dataPath: 'funnel',
            valuePath: 'count',
            labelPath: 'stage'
        }
    ];
    dash.addWidget(funnel, 2, 1, 2, 2);

    // Delivery Route Map (Diagram)
    routeMap = new Dashboards.DiagramWidget();
    routeMap.id = "routeMapDiagram";
    dash.addWidget(routeMap, 4, 1, 2, 2);

    // ========================================================
    // ROW 3: LETTERS INFLUX (LINE CHART) & NAUGHTY/NICE LIST (GRID)
    // ========================================================

    // Letters to Santa Daily Received (Line Chart)
    lineChart = new Dashboards.ChartWidget();
    lineChart.id = "lineLetters";
    lineChart.chartType = Dashboards.ChartType.Line;
    lineChart.dataSource = 'santa-data';
    lineChart.title = "Letters to Santa Daily Influx (Dec 1 - 24 Spike)";
    lineChart.showLegend = false;
    lineChart.series = [
        {
            name: 'Letters to Santa',
            dataPath: 'lettersTrend',
            labelPath: 'label',
            dayX: 'day',
            lettersY: 'letters'
        }
    ];
    dash.addWidget(lineChart, 0, 3, 3, 2);

    // Naughty & Nice Records (Data Grid)
    gridWidget = new Dashboards.GridWidget();
    gridWidget.id = "naughtyNiceGrid";
    gridWidget.dataSource = 'santa-data';
    gridWidget.dataPath = 'naughtyNice';
    dash.addWidget(gridWidget, 3, 3, 3, 2);

    // Render the complete dashboard
    dash.render();

    // Apply vibrant festive colors to charts & gauges
    customizeVisuals();

    // Initialize the Delivery Route Diagram Map
    initRouteMap(routeMap);

    // Start Live Heartbeat Simulation Loop
    startSimulation();
});

// Format seconds into HH:MM:SS
function formatTime(totalSec) {
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    return String(h).padStart(2, '0') + "h " + String(m).padStart(2, '0') + "m " + String(s).padStart(2, '0') + "s";
}

// Build the Delivery Route Map inside DiagramWidget
function initRouteMap(diagWidget) {
    setTimeout(function () {
        var diagramView = diagWidget.control;
        var diagram = diagramView ? diagramView.diagram : diagWidget.diagram;
        if (!diagram) return;

        diagram.clearAll();
        diagram.backBrush = "#0b1329";
        diagram.showGrid = false;
        diagram.autoScroll = false;
        diagram.allowInplaceEdit = false;

        // Default theme for newly drawn nodes and links
        var Theme = Diagramming.Theme;
        var Style = Diagramming.Style;
        if (Theme && Style) {
            var theme = new Theme();
            var shapeNodeStyle = new Style();
            shapeNodeStyle.brush = "#38bdf8";
            shapeNodeStyle.stroke = "#ffffff";
            shapeNodeStyle.textColor = "#ffffff";
            shapeNodeStyle.fontName = "Segoe UI, Inter, sans-serif";
            shapeNodeStyle.fontSize = 3;
            theme.styles.set("std:ShapeNode", shapeNodeStyle);

            var linkStyle = new Style();
            linkStyle.stroke = "#fbbf24";
            linkStyle.headBrush = "#fbbf24";
            linkStyle.textColor = "#ffffff";
            linkStyle.fontName = "Segoe UI, Inter, sans-serif";
            linkStyle.fontSize = 2.8;
            theme.styles.set("std:DiagramLink", linkStyle);
            diagram.theme = theme;
        }

        diagram.linkHeadShape = Diagramming.Shape.fromId("Triangle");
        diagram.linkHeadBrush = "#fbbf24";
        diagram.linkStroke = "#fbbf24";

        var font = new Drawing.Font("Segoe UI", 3.2, Drawing.FontStyle.Bold);

        // Define Cities with compact, balanced coordinates so Sydney is fully visible
        var cities = [
            { name: "North Pole", x: 37, y: 6, w: 22, h: 8, color: "#ef4444" },
            { name: "London", x: 16, y: 24, w: 16, h: 8, color: "#38bdf8" },
            { name: "Paris", x: 38, y: 34, w: 16, h: 8, color: "#38bdf8" },
            { name: "New York", x: 4, y: 44, w: 18, h: 8, color: "#38bdf8" },
            { name: "Tokyo", x: 68, y: 22, w: 16, h: 8, color: "#38bdf8" },
            { name: "Sydney", x: 70, y: 42, w: 16, h: 8, color: "#38bdf8" }
        ];

        var nodes = {};
        cities.forEach(function (c) {
            var node = diagram.factory.createShapeNode(c.x, c.y, c.w, c.h);
            node.text = c.name;
            node.font = font;
            node.textColor = "#ffffff";
            node.brush = c.color;
            node.stroke = "#ffffff";
            node.strokeThickness = 0.5;
            nodes[c.name] = node;
        });

        // Flight Paths (Dotted Golden Splines) - Shorter, clean Tokyo to Sydney connection
        var paths = [
            ["North Pole", "London"],
            ["London", "Paris"],
            ["Paris", "New York"],
            ["North Pole", "Tokyo"],
            ["Tokyo", "Sydney"]
        ];

        paths.forEach(function (p) {
            var link = diagram.factory.createDiagramLink(nodes[p[0]], nodes[p[1]]);
            link.stroke = "#fbbf24";
            link.strokeThickness = 0.8;
            link.strokeDashStyle = Drawing.DashStyle.Dot;
            link.headShape = Diagramming.Shape.fromId("Triangle");
            link.headBrush = "#fbbf24";
        });

        // Santa's Sleigh Node (Animated Indicator)
        var sleigh = diagram.factory.createShapeNode(nodes["London"].bounds.x + 8, nodes["London"].bounds.y - 5, 14, 6);
        sleigh.text = "Sleigh";
        sleigh.font = new Drawing.Font("Segoe UI", 2.2, Drawing.FontStyle.Bold);
        sleigh.textColor = "#ffffff";
        sleigh.brush = "#dc2626";
        sleigh.stroke = "#fbbf24";
        sleigh.strokeThickness = 0.8;

        diagram.bounds = new Drawing.Rect(0, 0, 94, 54);
        if (diagramView) {
            diagramView.behavior = Diagramming.Behavior.LinkShapes;
            diagramView.autoScroll = true;
            diagramView.zoomToRect(new Drawing.Rect(0, 0, 94, 54));
        }
    }, 400);
}

// Live Heartbeat Simulation
function startSimulation() {
    if (simulationTimer) clearInterval(simulationTimer);
    simulationTimer = setInterval(function () {
        if (!isSimulating) return;

        // Increment gifts delivered (~250-400 gifts per second)
        santaDataStore.kpis.gifts += Math.floor(Math.random() * 150) + 250;

        // Decrement countdown
        if (countdownSecs > 0) {
            countdownSecs--;
            santaDataStore.kpis.countdown = formatTime(countdownSecs);
        }

        // Increment cookies eaten (~10-25 cookies per second)
        santaDataStore.kpis.cookies += Math.floor(Math.random() * 15) + 10;

        // Fluctuate Sleigh Speed (between 1750 and 2150 km/h)
        var speedDelta = Math.floor(Math.random() * 41) - 20;
        santaDataStore.telemetry.speed = Math.min(2400, Math.max(1600, santaDataStore.telemetry.speed + speedDelta));

        // Reindeer Energy (slow gentle drain with snack recharge)
        if (Math.random() < 0.15) {
            santaDataStore.telemetry.energy = Math.min(100, santaDataStore.telemetry.energy + 2); // carrot snack!
        } else if (Math.random() < 0.3) {
            santaDataStore.telemetry.energy = Math.max(70, santaDataStore.telemetry.energy - 1);
        }

        // Refresh Dashboard
        if (dash && dash.dashboard) {
            if (santaSource) { santaSource.refresh(); }
        }
    }, 1000);
}



// Simulation Toggle
function toggleSimulation() {
    isSimulating = !isSimulating;
    var btn = document.getElementById("btnSim");
    if (btn) {
        btn.textContent = isSimulating ? "Pause Telemetry" : "Resume Telemetry";
        btn.style.backgroundColor = isSimulating ? "#ef4444" : "#22c55e";
    }
}





// Apply holiday colours to Funnel, Line chart, and Gauges
function customizeVisuals() {
    setTimeout(function () {
        // Funnel Chart: Distinct festive colors per slice & elegant side margins
        if (funnel && funnel.control && funnel.control.plot) {
            var fc = funnel.control;
            if (fc.plot.margin) {
                fc.plot.margin.left = 50;
                fc.plot.margin.right = 50;
            }
            var funnelBrushes = new Collections.List([
                new Drawing.Brush("#38bdf8"), // Arctic Cyan (Letters Received)
                new Drawing.Brush("#fbbf24"), // Star Gold (Wishes Approved)
                new Drawing.Brush("#22c55e"), // Holly Green (Toys Built)
                new Drawing.Brush("#c084fc"), // Lavender Berry (Gifts Wrapped)
                new Drawing.Brush("#ef4444")  // Santa Crimson (Sleigh Loaded)
            ]);
            var seriesBrushes = new Collections.List([funnelBrushes]);
            var seriesStrokes = new Collections.List([new Collections.List([new Drawing.Brush("#ffffff")])]);
            var seriesThicknesses = new Collections.List([new Collections.List([2.0])]);

            fc.plot.seriesStyle = new Charting.PerElementSeriesStyle(seriesBrushes, seriesStrokes, seriesThicknesses);
            if (fc.theme) {
                fc.theme.dataLabelsBrush = new Drawing.Brush("#ffffff");
            }
            fc.draw();
        }

        // Line Chart: Glowing Crimson Red curve with soft translucent fill and gold labels
        if (lineChart && lineChart.control && lineChart.control.plot) {
            var lc = lineChart.control;
            // PerSeriesStyle expects flat List<Brush>, List<Brush>, List<Number>
            var lineFills = new Collections.List([new Drawing.Brush("rgba(239, 68, 68, 0.25)")]);
            var lineStrokes = new Collections.List([new Drawing.Brush("#ef4444")]);
            var lineThicknesses = new Collections.List([4.0]);

            lc.plot.seriesStyle = new Charting.PerSeriesStyle(lineFills, lineStrokes, lineThicknesses);
            if (lc.theme) {
                lc.theme.dataLabelsBrush = new Drawing.Brush("#fbbf24");
                lc.theme.highlightStroke = new Drawing.Brush("#fbbf24");
                lc.theme.axisTitleBrush = new Drawing.Brush("#cbd5e1");
                lc.theme.axisLabelsBrush = new Drawing.Brush("#94a3b8");
                lc.theme.axisStroke = new Drawing.Brush("#475569");
                lc.theme.gridLineColor = new Drawing.Color("#1e293b");
            }
            lc.draw();
        }

        // Sleigh Speedometer Gauge: Dark dial with Green, Gold, Red speed ranges
        if (gaugeSpeed && gaugeSpeed.control && gaugeSpeed.control.scales && gaugeSpeed.control.scales[0]) {
            var sc = gaugeSpeed.control.scales[0];
            sc.fill = '#0e1832';
            sc.stroke = '#38bdf8';

            if (MindFusion.Gauges && MindFusion.Gauges.Range) {
                var rGreen = new MindFusion.Gauges.Range();
                rGreen.minValue = 0;
                rGreen.maxValue = 1200;
                rGreen.fill = 'rgba(34, 197, 94, 0.5)';
                sc.addRange(rGreen);

                var rGold = new MindFusion.Gauges.Range();
                rGold.minValue = 1200;
                rGold.maxValue = 2000;
                rGold.fill = 'rgba(251, 191, 36, 0.5)';
                sc.addRange(rGold);

                var rRed = new MindFusion.Gauges.Range();
                rRed.minValue = 2000;
                rRed.maxValue = 2500;
                rRed.fill = 'rgba(239, 68, 68, 0.5)';
                sc.addRange(rRed);
            }

            if (sc.pointers && sc.pointers[0]) {
                sc.pointers[0].fill = '#ef4444';
            }
            gaugeSpeed.control.draw();
        }

        // Reindeer Energy Gauge: Semicircle with Low, Med, High zones
        if (gaugeEnergy && gaugeEnergy.control && gaugeEnergy.control.scales && gaugeEnergy.control.scales[0]) {
            var ec = gaugeEnergy.control.scales[0];
            ec.fill = '#0e1832';
            ec.stroke = '#22c55e';

            if (MindFusion.Gauges && MindFusion.Gauges.Range) {
                var eLow = new MindFusion.Gauges.Range();
                eLow.minValue = 0;
                eLow.maxValue = 30;
                eLow.fill = 'rgba(239, 68, 68, 0.5)';
                ec.addRange(eLow);

                var eMed = new MindFusion.Gauges.Range();
                eMed.minValue = 30;
                eMed.maxValue = 70;
                eMed.fill = 'rgba(251, 191, 36, 0.5)';
                ec.addRange(eMed);

                var eHigh = new MindFusion.Gauges.Range();
                eHigh.minValue = 70;
                eHigh.maxValue = 100;
                eHigh.fill = 'rgba(34, 197, 94, 0.5)';
                ec.addRange(eHigh);
            }

            if (ec.pointers && ec.pointers[0]) {
                ec.pointers[0].fill = '#22c55e';
            }
            gaugeEnergy.control.draw();
        }
    }, 400);
}


