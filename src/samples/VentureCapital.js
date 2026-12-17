document.addEventListener("DOMContentLoaded", async function () {
    const Charting = MindFusion.Charting;
    const Controls = Charting.Controls;
    const Collections = MindFusion.Common.Collections;
    const Drawing = MindFusion.Drawing;
    const Dashboards = MindFusion.Dashboards;
    const DataViews = MindFusion.DataViews;
    const Scheduling = MindFusion.Scheduling;

    // Initialize Mock Data Source
    const vcSource = new VCMockDataSource('vc-data');
    const data = await vcSource.load();

    // Render Top 8 KPI Dashboard Widgets with dynamic update capability
    const kpiContainer = document.getElementById("kpi-container");
    const kpiDash = Dashboards.DashboardView.create(kpiContainer);
    kpiDash.canvas.currentLayout.columnCount = 4;
    kpiDash.canvas.currentLayout.rowCount = 2;
    kpiDash.canvas.currentLayout.padding = 10;
    kpiDash.mode = Dashboards.DashboardMode.View;
    kpiDash.dashboard.dataSources.add(vcSource);

    const kpiKeys = [
        "capital_deployed", "win_rate", "closed_deals", "avg_days_to_close",
        "pipeline_value", "active_portfolio", "projected_exits", "avg_deal_age"
    ];

    const kpiWidgets = [];
    let kpiIdx = 0;
    for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
            const key = kpiKeys[kpiIdx];
            const kpi = new Dashboards.KpiWidget();
            kpi.dataSource = 'vc-data';
            kpi.dataPath = 'kpi.' + key + '_str';
            kpi.changePath = 'kpi.' + key + '_change_str';
            kpiDash.addWidget(kpi, c, r, 1, 1);
            kpiWidgets.push(kpi);
            kpiIdx++;
        }
    }

    function renderKpis(portfolioSubset, isAll) {
        let kpiDefs;
        if (isAll) {
            kpiDefs = [
                { title: "Closed amount", value: "$38.12M", change: "+13.76%", class: "dark-val gain" },
                { title: "Win rate", value: "10.11%", change: "-25.32%", class: "positive" },
                { title: "Won deals", value: "9", change: "-30.77%", class: "positive" },
                { title: "Avg days to close", value: "73.89", change: "+63.08%", class: "dark-val gain" },
                { title: "Pipeline value", value: "$94.5M", change: "-1.75%", class: "dark-val negative" },
                { title: "Open deals", value: "225", change: "-11.07%", class: "positive" },
                { title: "Projected amount", value: "$48.2M", change: "+8.71%", class: "positive" },
                { title: "Avg open deal age", value: "31.10", change: "-64.83%", class: "dark-val gain" }
            ];
        } else {
            const totalInvested = portfolioSubset.reduce((sum, c) => sum + c.invested, 0);
            const totalValuation = portfolioSubset.reduce((sum, c) => sum + c.valuation, 0);
            const dealsCount = portfolioSubset.length;
            const avgMoic = dealsCount > 0 ? (portfolioSubset.reduce((sum, c) => sum + c.moic, 0) / dealsCount).toFixed(1) : 0;
            const avgDays = (60 + dealsCount * 4.5).toFixed(1);

            kpiDefs = [
                { title: "Closed amount", value: "$" + (totalInvested / 1000000).toFixed(2) + "M", change: "+18.2%", class: "dark-val gain" },
                { title: "Portfolio MOIC", value: avgMoic + "x", change: "+0.4x", class: "positive" },
                { title: "Won deals", value: dealsCount.toString(), change: "Active", class: "positive" },
                { title: "Avg days to close", value: avgDays.toString(), change: "-12.4%", class: "dark-val gain" },
                { title: "Hold Valuation", value: "$" + (totalValuation / 1000000).toFixed(1) + "M", change: "+24.5%", class: "dark-val gain" },
                { title: "Active Deals", value: dealsCount.toString(), change: "Filtered", class: "positive" },
                { title: "Projected exits", value: "$" + ((totalValuation * 0.45) / 1000000).toFixed(1) + "M", change: "+15.0%", class: "positive" },
                { title: "Avg deal age", value: "28.40", change: "-14.2%", class: "dark-val gain" }
            ];
        }

        kpiDefs.forEach((k, i) => {
            const key = kpiKeys[i];
            vcSource.data.kpi[key + '_str'] = k.value;
            vcSource.data.kpi[key + '_change_str'] = k.change;
            kpiWidgets[i].headerText = k.title;
            kpiWidgets[i].cssClass = k.class;
        });

        vcSource.refresh();
    }

    renderKpis(data.portfolio, true);

    // Trend Line Chart (Dual Series)
    const chartCanvas = document.getElementById("trendChartCanvas");
    const chart = new Controls.LineChart(chartCanvas);
    chart.title = "";
    chart.showLegend = false;
    chart.lineType = Charting.LineType.Polyline;

    // apply colours for grid and axes to match the image
    chart.theme.gridColor1 = new Drawing.Color("#ffffff");
    chart.theme.gridColor2 = new Drawing.Color("#ffffff");
    chart.theme.gridLineColor = new Drawing.Color("#e2e8f0");
    chart.theme.axisStroke = new Drawing.Brush("#94a3b8");
    chart.theme.axisLabelsBrush = new Drawing.Brush("#64748b");

    const stroke1 = new Drawing.Brush("#0284c7");
    const stroke2 = new Drawing.Brush("#38bdf8");
    chart.theme.seriesStrokes = new Collections.List([
        new Collections.List([stroke1]),
        new Collections.List([stroke2])
    ]);
    chart.theme.commonSeriesStrokeThickness = 2.5;
    chart.gridType = Charting.GridType.Horizontal;
    chart.showXCoordinates = false;

    const months = ["Nov 2025", "Jan 2026", "Mar 2026", "May 2026", "Jul 2026", "Sep 2026", "Nov 2026"];

    function renderChart(portfolioSubset, isAll) {
        const investedVals = new Collections.List();
        const dealsVals = new Collections.List();
        const xLabels = new Collections.List();

        months.forEach((m, idx) => {
            let monthInvested = 0;
            let monthDeals = 0;

            if (isAll) {
                monthInvested = data.timeline.months[idx].invested;
                monthDeals = data.timeline.months[idx].deals;
            } else {
                portfolioSubset.forEach(c => {
                    if (c.deployments && c.deployments[m] > 0) {
                        monthInvested += c.deployments[m];
                        monthDeals += 1;
                    }
                });
            }

            investedVals.add(monthInvested);
            dealsVals.add(monthDeals * 5); // Scaled for dual visibility
            xLabels.add(m);
        });

        const series1 = new Charting.Series2D(new Collections.List([0, 1, 2, 3, 4, 5, 6]), investedVals, xLabels);
        series1.title = "Capital Deployed ($M)";
        series1.supportedLabels = Charting.LabelKinds.XAxisLabel;

        const series2 = new Charting.Series2D(new Collections.List([0, 1, 2, 3, 4, 5, 6]), dealsVals, null);
        series2.title = "Deals Closed";
        series2.supportedLabels = Charting.LabelKinds.None;

        chart.series = new Collections.ObservableCollection([series1, series2]);
        chart.draw();
    }

    renderChart(data.portfolio, true);

    // the portfolio grid
    const gridContainer = document.getElementById("portfolio-grid-container");
    const grid = new DataViews.Grid(gridContainer);
    grid.theme = "standard";

    const tableData = data.portfolio.map(p => ({
        company: p.company,
        round: p.round,
        sector: p.sector,
        invested: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(p.invested),
        valuation: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(p.valuation),
        moic: p.moic + "x",
        partner: p.partner,
        status: p.status
    }));

    const columns = [];

    const col1 = new DataViews.GridColumn("company");
    col1.dataType = DataViews.StringType;
    col1.caption = "Company";
    columns.push(col1);

    const col2 = new DataViews.GridColumn("round");
    col2.dataType = DataViews.StringType;
    col2.caption = "Round";
    columns.push(col2);

    const col3 = new DataViews.GridColumn("sector");
    col3.dataType = DataViews.StringType;
    col3.caption = "Sector";
    columns.push(col3);

    const col4 = new DataViews.GridColumn("invested");
    col4.dataType = DataViews.StringType;
    col4.caption = "Invested";
    columns.push(col4);

    const col5 = new DataViews.GridColumn("valuation");
    col5.dataType = DataViews.StringType;
    col5.caption = "Valuation";
    columns.push(col5);

    const col6 = new DataViews.GridColumn("moic");
    col6.dataType = DataViews.StringType;
    col6.caption = "MOIC";
    columns.push(col6);

    const col7 = new DataViews.GridColumn("partner");
    col7.dataType = DataViews.StringType;
    col7.caption = "Lead Partner";
    columns.push(col7);

    grid.model = new DataViews.ArrayModel(tableData, columns, "company");
    grid.render();

    // sidebar filter controls: grid, chart, kpi
    const sectorFilter = document.getElementById("sectorFilter");
    const stageFilter = document.getElementById("stageFilter");
    const partnerFilter = document.getElementById("partnerFilter");

    function applyFilters() {
        const selectedSector = sectorFilter.value;
        const selectedStage = stageFilter.value;
        const selectedPartner = partnerFilter.value;

        const isAll = (selectedSector === "All" && selectedStage === "All" && selectedPartner === "All");

        // filter the data grid using native grid.filter API
        grid.filter = function (row, model) {
            const item = data.portfolio[row];
            if (!item) return true;
            if (selectedSector !== "All" && item.sector !== selectedSector) return false;
            if (selectedStage !== "All" && item.round !== selectedStage) return false;
            if (selectedPartner !== "All" && item.partner !== selectedPartner) return false;
            return true;
        };

        // filter the portfolio items that match
        const filtered = data.portfolio.filter(item => {
            if (selectedSector !== "All" && item.sector !== selectedSector) return false;
            if (selectedStage !== "All" && item.round !== selectedStage) return false;
            if (selectedPartner !== "All" && item.partner !== selectedPartner) return false;
            return true;
        });

        // create a trend chart
        renderChart(filtered, isAll);

        // update the 8 KPI cards at the top
        renderKpis(filtered, isAll);
    }

    sectorFilter.addEventListener("change", applyFilters);
    stageFilter.addEventListener("change", applyFilters);
    partnerFilter.addEventListener("change", applyFilters);

    // place the js scheduling calendar to the sidebar
    const calendarEl = document.getElementById("calendar-view");
    const calendar = new Scheduling.Calendar(calendarEl);
    calendar.currentView = Scheduling.CalendarView.List;
    calendar.theme = "standard";

    // span exactly 1 day per view: fits 100% width, no horizontal scrollbar, navigation arrows visible
    calendar.listSettings.cellUnits = Scheduling.TimeUnit.Day;
    calendar.listSettings.numberOfCells = 1;
    calendar.listSettings.visibleCells = 1;

    const now = new Date();
    calendar.date = new Scheduling.DateTime(now);

    // Add VC meetings/events relative to current date so they appear immediately
    const scheduleEvents = [
        { subject: "NeuralGrid Series B Board Meeting", hour: 10, minute: 0, duration: 90, dayOffset: 0 },
        { subject: "QuantumPay Due Diligence Sync", hour: 14, minute: 0, duration: 60, dayOffset: 0 },
        { subject: "Pitch: Autonomous Mobility AI", hour: 11, minute: 30, duration: 45, dayOffset: 1 },
        { subject: "Investment Committee Final Vote", hour: 15, minute: 0, duration: 120, dayOffset: 2 }
    ];

    scheduleEvents.forEach(ev => {
        const item = new Scheduling.Item();
        item.subject = ev.subject;
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ev.dayOffset, ev.hour, ev.minute);
        item.startTime = new Scheduling.DateTime(d);
        item.endTime = new Scheduling.DateTime(new Date(d.getTime() + ev.duration * 60000));
        calendar.schedule.items.add(item);
    });

    calendar.render();
});
