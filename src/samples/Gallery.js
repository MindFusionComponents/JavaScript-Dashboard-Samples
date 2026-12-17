var db = MindFusion.Dashboards;
var Charting = MindFusion.Charting;
var Collections = MindFusion.Common.Collections;
var Drawing = MindFusion.Drawing;
var c = MindFusion.Controls;
var dash;

document.addEventListener("DOMContentLoaded", function () {
        // Ensure info drawer starts collapsed so dashboard has full viewport width
        collapsed = true;

        dash = db.DashboardView.create(document.getElementById("dashboard"));
        c.ThemeManager.currentTheme = "light";

        var customSource = new CustomDataSource('data');
        dash.dashboard.dataSources.add(customSource);

        dash.canvas.currentLayout.columnCount = 4;
        dash.canvas.currentLayout.padding = 10;

        if (dash.widgetPalette && dash.widgetPalette.element) {
                dash.widgetPalette.element.style.flex = "0 0 190px";
                dash.widgetPalette.element.style.maxWidth = "200px";
        }

        // Clean series configurations for each chart type:
        var biaxialSeries = [
                {
                        name: 'Visual Components',
                        dataPath: 'chart.data',
                        coordPath: 'index',
                        valuePath: 'value',
                        labelPath: 'label',
                        radiusPath: 'price'
                },
                {
                        name: 'Planning Suites',
                        dataPath: 'chart.data',
                        coordPath: 'index',
                        valuePath: 'number',
                        labelPath: 'dept',
                        radiusPath: 'price'
                }
        ];

        var singleSeries = [
                {
                        name: 'Performance',
                        dataPath: 'chart.data',
                        valuePath: 'value',
                        labelPath: 'label'
                }
        ];

       var bubbleSeries = [
		{
			name: 'Telemetry Metrics',
			dataPath: 'chart.data',
			coordPath: 'index',
			valuePath: 'value',
			radiusPath: 'price',
			labelPath: 'label'
		}
	];

        var candlestickSeries = [
                {
                        name: 'Trading',
                        dataPath: 'chart.data',
                        labelPath: 'label',
                        coordPath: 'index',
                        openPath: 'open',
                        closePath: 'close',
                        lowPath: 'low',
                        highPath: 'high'
                }
        ];

        var funnelSeries = [
                {
                        name: 'Sales Pipeline',
                        dataPath: 'chart.funnel',
                        valuePath: 'value',
                        labelPath: 'label'
                }
        ];

        function addCategoryHeader(row, title) {
                var label = new db.LabelWidget();
                label.cssClass = "category-label";
                label.text = title;
                dash.addWidget(label, 0, row, 4, 1);
        }

        function addGalleryItem(colPair, row, title, code, widget, rowHeight) {
                var labelCol = (colPair === 0) ? 0 : 2;
                var widgetCol = (colPair === 0) ? 1 : 3;
                var wh = rowHeight || 4;

                var lblHeader = new db.LabelWidget();
                lblHeader.cssClass = "header-label";
                lblHeader.text = title;
                dash.addWidget(lblHeader, labelCol, row, 1, 1);

                var lblCode = new db.LabelWidget();
                lblCode.cssClass = "code-label";
                lblCode.text = code;
                dash.addWidget(lblCode, labelCol, row + 1, 1, wh - 1);

                dash.addWidget(widget, widgetCol, row, 1, wh);
        }

        var r = 0;

        // ==========================================
        // GENERAL WIDGETS
        // ==========================================
        addCategoryHeader(r, "General Widgets");
        r += 1;

        // LabelWidget | KpiWidget
        var labelDemo = new db.LabelWidget();
        labelDemo.text = "MindFusion Dashboards delivers interactive HTML5 components for business intelligence and telemetry.";
        addGalleryItem(0, r, "LabelWidget", "new db.LabelWidget()", labelDemo, 3);

        var kpi = new db.KpiWidget();
        kpi.dataSource = 'data';
        kpi.headerPath = "sales.product";
        kpi.headerFontSize = '12px';
        kpi.valueFontSize = '26px';
        kpi.dataPath = 'sales.revenue';
        kpi.valueFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
        kpi.footerText = "Gross Annual Revenue";
        addGalleryItem(1, r, "KpiWidget", "new db.KpiWidget()", kpi, 3);
        r += 3;

        // ImageWidget | DiagramWidget
        var image = new db.ImageWidget();
        image.dataSource = 'data';
        image.imageUrl = '../assets/dataflow_logo.png';
        addGalleryItem(0, r, "ImageWidget", "new db.ImageWidget()", image, 4);

        var diagram = new db.DiagramWidget();
        addGalleryItem(1, r, "DiagramWidget", "new db.DiagramWidget()", diagram, 4);
        initDiagramContent(diagram);
        r += 4;

        // ==========================================
        // CHART WIDGETS
        // ==========================================
        addCategoryHeader(r, "Chart Widgets");
        r += 1;

        // Area Chart | Bar Chart
        var areaChart = new db.ChartWidget(db.ChartType.Area);
        areaChart.dataSource = 'data';
        areaChart.series = biaxialSeries;
        areaChart.showLegend = false;
        areaChart.showDataLabels = Charting.LabelKinds.None;
        areaChart.showXCoordinates = false;
        addGalleryItem(0, r, "Area Chart", "new db.ChartWidget(db.ChartType.Area)", areaChart, 4);

        var barChart = new db.ChartWidget(db.ChartType.Bar);
        barChart.dataSource = 'data';
        barChart.series = biaxialSeries;
        barChart.showLegend = false;
        barChart.showDataLabels = Charting.LabelKinds.None;
        barChart.showXCoordinates = false;
        addGalleryItem(1, r, "Bar Chart", "new db.ChartWidget(db.ChartType.Bar)", barChart, 4);
        r += 4;

        // Bubble Chart | Candlestick Chart
        var bubbleChart = new db.ChartWidget(db.ChartType.Bubble);
        bubbleChart.dataSource = 'data';
        bubbleChart.series = bubbleSeries;
        bubbleChart.showLegend = false;
        bubbleChart.showDataLabels = Charting.LabelKinds.None;
        addGalleryItem(0, r, "Bubble Chart", "new db.ChartWidget(db.ChartType.Bubble)", bubbleChart, 4);

        var candleChart = new db.ChartWidget(db.ChartType.Candlestick);
        candleChart.dataSource = 'data';
        candleChart.series = candlestickSeries;
        candleChart.showLegend = false;
        candleChart.showDataLabels = Charting.LabelKinds.None;
        candleChart.showXCoordinates = false;
        addGalleryItem(1, r, "Candlestick Chart", "new db.ChartWidget(db.ChartType.Candlestick)", candleChart, 4);
        r += 4;

        // Funnel Chart | Line Chart
        var funnelChart = new db.ChartWidget(db.ChartType.Funnel);
        funnelChart.dataSource = 'data';
        funnelChart.series = funnelSeries;
        funnelChart.showLegend = false;
        funnelChart.showDataLabels = Charting.LabelKinds.InnerLabel;
        addGalleryItem(0, r, "Funnel Chart", "new db.ChartWidget(db.ChartType.Funnel)", funnelChart, 4);

        var lineChart = new db.ChartWidget(db.ChartType.Line);
        lineChart.dataSource = 'data';
        lineChart.series = biaxialSeries;
        lineChart.showLegend = false;
        lineChart.showDataLabels = Charting.LabelKinds.None;
        lineChart.showXCoordinates = false;
        addGalleryItem(1, r, "Line Chart", "new db.ChartWidget(db.ChartType.Line)", lineChart, 4);
        r += 4;

        // Pie Chart | Radar Chart
        var pieChart = new db.ChartWidget(db.ChartType.Pie);
        pieChart.dataSource = 'data';
        pieChart.series = singleSeries;
        pieChart.showLegend = false;
        pieChart.showDataLabels = Charting.LabelKinds.OuterLabel;
        addGalleryItem(0, r, "Pie Chart", "new db.ChartWidget(db.ChartType.Pie)", pieChart, 4);

        var radarChart = new db.ChartWidget(db.ChartType.Radar);
        radarChart.dataSource = 'data';
        radarChart.series = singleSeries;
        radarChart.showLegend = false;
        radarChart.showDataLabels = Charting.LabelKinds.None;
        addGalleryItem(1, r, "Radar Chart", "new db.ChartWidget(db.ChartType.Radar)", radarChart, 4);
        r += 4;

        // Configure chart styling: soft opacity for Area and Radar, bold strokes for Line
        setTimeout(function () {
                if (areaChart.control) {
                        areaChart.control.areaOpacity = 0.55;
                        areaChart.control.draw();
                }
                if (lineChart.control && lineChart.control.theme) {
                        lineChart.control.theme.commonSeriesStrokeThicknesses = new Collections.List([3, 3]);
                        lineChart.control.theme.commonSeriesStrokes = new Collections.List([
                                new Drawing.Brush("#2563eb"),
                                new Drawing.Brush("#f59e0b")
                        ]);
                        lineChart.control.draw();
                }
                if (funnelChart.control) {
                        funnelChart.control.showLegend = false;
                        funnelChart.control.draw();
                }
                if (radarChart.control) {
                        var rc = radarChart.control;
                        rc.areaOpacity = 0.55;
                        rc.showCoordinates = false;
                        rc.defaultAxis.title = "";
                        rc.gridDivisions = 4;
                        rc.chartPadding = 50;
                        rc.showLegend = false;

                        var categories = ["Speed", "Reliability", "Security", "Scale", "UX"];
                        rc.axes.clear();
                        for (var i = 0; i < categories.length; i++) {
                                var axis = new Charting.Axis();
                                axis.title = categories[i];
                                axis.minValue = 0;
                                axis.maxValue = 100;
                                rc.axes.add(axis);
                        }

                        if (rc.plot && rc.plot.axisOptions) {
                                rc.plot.axisOptions.titleFont = new Drawing.Font("Inter, sans-serif", 10);
                                rc.plot.axisOptions.titleBrush = new Drawing.Brush("#475569");
                        }
                        rc.draw();
                }
        }, 150);

        // ==========================================
        // GAUGE WIDGETS
        // ==========================================
        addCategoryHeader(r, "Gauge Widgets");
        r += 1;

        // Vertical Gauge | Horizontal Gauge
        var gVert = new db.GaugeWidget(db.GaugeType.Vertical);
        gVert.dataSource = 'data';
        gVert.dataPath = 'gauge';
        gVert.valuePath = 'vertical';
        gVert.minPath = 'min';
        gVert.maxPath = 'max';
        addGalleryItem(0, r, "Vertical Gauge", "new db.GaugeWidget(db.GaugeType.Vertical)", gVert, 4);

        var gHoriz = new db.GaugeWidget(db.GaugeType.Horizontal);
        gHoriz.dataSource = 'data';
        gHoriz.dataPath = 'gauge';
        gHoriz.valuePath = 'horizontal';
        gHoriz.minPath = 'min';
        gHoriz.maxPath = 'max';
        addGalleryItem(1, r, "Horizontal Gauge", "new db.GaugeWidget(db.GaugeType.Horizontal)", gHoriz, 4);
        r += 4;

        // Circle Gauge | Semicircle Gauge
        var gCirc = new db.GaugeWidget(db.GaugeType.Circle);
        gCirc.dataSource = 'data';
        gCirc.dataPath = 'gauge';
        gCirc.valuePath = 'circle';
        gCirc.minPath = 'min';
        gCirc.maxPath = 'max';
        addGalleryItem(0, r, "Circle Gauge", "new db.GaugeWidget(db.GaugeType.Circle)", gCirc, 4);

        var gSemi = new db.GaugeWidget(db.GaugeType.Semicircle);
        gSemi.dataSource = 'data';
        gSemi.dataPath = 'gauge';
        gSemi.valuePath = 'semicircle';
        gSemi.minPath = 'min';
        gSemi.maxPath = 'max';
        addGalleryItem(1, r, "Semicircle Gauge", "new db.GaugeWidget(db.GaugeType.Semicircle)", gSemi, 4);
        r += 4;

        // ==========================================
        // MAPPING & SCHEDULING
        // ==========================================
        addCategoryHeader(r, "Mapping & Scheduling");
        r += 1;

        // MapWidget | CalendarWidget
        var mapWidget = new db.MapWidget();
        mapWidget.dataSource = 'data';
        mapWidget.dataPath = 'map';
        mapWidget.location = "40.7128, -74.0060";
        mapWidget.zoomFactor = 4;
        mapWidget.baseMap.urlTemplate = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
        addGalleryItem(0, r, "MapWidget", "new db.MapWidget()", mapWidget, 4);

        var calendarWidget = new db.CalendarWidget();
        addGalleryItem(1, r, "CalendarWidget", "new db.CalendarWidget()", calendarWidget, 4);

        initMapContent(mapWidget);
        initCalendarContent(calendarWidget);
        r += 4;

        // ==========================================
        // CLOCKS & DATAVIEWS
        // ==========================================
        addCategoryHeader(r, "Time & DataViews");
        r += 1;

        // Countdown Timer | Stopwatch Timer
        var t1 = window.Temporal.Now.zonedDateTimeISO();
        const timerDown = new db.ClockWidget();
        timerDown.timerType = db.TimerType.Down;
        timerDown.value = t1.add({ minutes: 12, seconds: 45 }).toString();
        addGalleryItem(0, r, "Countdown Timer", "new db.ClockWidget(db.TimerType.Down)", timerDown, 4);

        const timerUp = new db.ClockWidget();
        timerUp.timerType = db.TimerType.Up;
        timerUp.value = t1.add({ minutes: -8, seconds: -20 }).toString();
        addGalleryItem(1, r, "Stopwatch Timer", "new db.ClockWidget(db.TimerType.Up)", timerUp, 4);
        r += 4;

        // GridWidget
        var gridLbl = new db.LabelWidget();
        gridLbl.cssClass = "header-label";
        gridLbl.text = "GridWidget";
        dash.addWidget(gridLbl, 0, r, 1, 1);

        var gridCode = new db.LabelWidget();
        gridCode.cssClass = "code-label";
        gridCode.text = "new db.GridWidget()";
        dash.addWidget(gridCode, 0, r + 1, 1, 3);

        var grid = new db.GridWidget();
        grid.dataSource = 'data';
        grid.dataPath = 'chart.data';
        dash.addWidget(grid, 1, r, 3, 4);
        r += 4;

        function initDiagramContent(w) {
                var dw = w || diagram;
                if (!dw) return;
                setTimeout(function () {
                        var d = dw.diagram || (dw.control ? dw.control.diagram : null);
                        if (d) {
                                d.backBrush = "#f8fafc";
                                d.clearAll();
                                var n1 = d.factory.createShapeNode(10, 8, 40, 20);
                                n1.text = "Data Pipeline";
                                n1.brush = "#eff6ff";
                                n1.stroke = "#3b82f6";
                                n1.textColor = "#1e40af";
                                var n2 = d.factory.createShapeNode(65, 8, 44, 20);
                                n2.text = "Analytics Engine";
                                n2.brush = "#ecfdf5";
                                n2.stroke = "#10b981";
                                n2.textColor = "#065f46";
                                var l = d.factory.createDiagramLink(n1, n2);
                                l.stroke = "#64748b";
                                l.headBrush = "#64748b";
                                d.resizeToFitItems(6);
                                var dv = dw.diagramView || dw.control;
                                if (dv && typeof dv.zoomToFit === "function") {
                                        dv.zoomToFit();
                                }
                                d.repaint();
                        }
                }, 100);
        }

        function initMapContent(w) {
                var mw = w || mapWidget;
                if (!mw) return;
                setTimeout(function () {
                        if (mw.control) {
                                var m = MindFusion.Mapping;
                                var loc = new m.LatLong(40.7128, -74.0060);
                                mw.control.load(loc, 4);
                        }
                }, 100);
        }

        function initCalendarContent(w) {
                var cw = w || calendarWidget;
                if (!cw) return;
                setTimeout(function () {
                        if (cw.control) {
                                var cal = cw.control;
                                cal.currentView = MindFusion.Scheduling.CalendarView.SingleMonth;
                                cal.theme = "light";
                                var schedule = MindFusion.Scheduling;
                                cal.schedule.items.clear();
                                var item = new schedule.Item();
                                item.startTime = schedule.DateTime.today().addHours(9);
                                item.endTime = item.startTime.addHours(2);
                                item.subject = "Sprint Planning";
                                cal.schedule.items.add(item);
                                cal.render();
                        }
                }, 100);
        }

        dash.dashboard.widgetLoaded.addEventListener(function (s, a) {
                var w = a.widget;
                if (w === diagram) initDiagramContent(w);
                else if (w === mapWidget) initMapContent(w);
                else if (w === calendarWidget) initCalendarContent(w);
        });

        var modeSelect = document.getElementById("mode");
        if (modeSelect) {
                modeSelect.value = (dash.mode !== undefined ? dash.mode : 1).toString();
                modeSelect.addEventListener("change", function (e) {
                        dash.mode = parseInt(e.target.value, 10);
                        if (dash.mode === db.DashboardMode.Edit) {
                                if (dash.widgetPalette && dash.widgetPalette.element) {
                                        dash.widgetPalette.element.style.flex = "0 0 190px";
                                        dash.widgetPalette.element.style.maxWidth = "200px";
                                }
                        }
                        initDiagramContent(diagram);
                        initMapContent(mapWidget);
                        initCalendarContent(calendarWidget);
                });
        }
});
