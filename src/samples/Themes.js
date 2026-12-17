var Charting = MindFusion.Charting;
var Controls = Charting.Controls;
var Collections = MindFusion.Common.Collections;
var Drawing = MindFusion.Drawing;
var Dashboards = MindFusion.Dashboards;
var Diagramming = MindFusion.Diagramming;
var Scheduling = MindFusion.Scheduling;
var DataViews = MindFusion.DataViews;
var UI = MindFusion.Common.UI;
var reverseMap = MindFusion.Controls.DomUtils.reverseMap;

var theme = "standard";

var showDashboard = true;
if (showDashboard) {
    //dashboard
    var dash = Dashboards.DashboardView.create(document.getElementById("dashboard"));
    const mockSource = new MockDataSource('mock-data');
    dash.dashboard.dataSources.add(mockSource);
    const chartSource = new ChartDataSource('chart-data');
    dash.dashboard.dataSources.add(chartSource);

    var kpi = new Dashboards.KpiWidget();
    kpi.dataSource = 'mock-data';
    kpi.headerPath = "sales.region";
    kpi.dataPath = 'sales.revenue';
    kpi.valueFormat = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
    dash.addWidget(kpi, 0, 0);

    var kpi = new Dashboards.KpiWidget();
    kpi.headerText = "Revenue";
    kpi.dataSource = 'mock-data';
    kpi.dataPath = 'sales.revenue';
    kpi.valueFormat = new Intl.NumberFormat("gb-GB", { style: "currency", currency: "GBP" });
    kpi.changePath = 'kpi.value';
    dash.addWidget(kpi, 1, 0);

    var kpi = new Dashboards.KpiWidget();
    kpi.headerPath = "kpi.header";
    kpi.dataSource = 'mock-data';
    kpi.changePath = 'kpi.change';
    kpi.changeFormat = new Intl.NumberFormat("en-US", { style: "percent" });
    kpi.footerPath = 'server.status';
    dash.addWidget(kpi, 2, 0);

    var kpi = new Dashboards.KpiWidget();
    kpi.dataSource = 'mock-data';
    kpi.dataPath = 'sales.revenue';
    kpi.valuePosition = 1;
    kpi.changePath = 'kpi.change';
    //   kpi.changeFormat = new Intl.NumberFormat("en-US", { style: "percent" });
    kpi.footerText = "Europe";
    dash.addWidget(kpi, 3, 0);

    var image = new Dashboards.ImageWidget();
    image.dataSource = 'mock-data';
    image.dataPath = 'branding.logo_url';
    dash.addWidget(image, 4, 0);

    var label = new Dashboards.LabelWidget();
    label.dataSource = 'mock-data';
    label.dataPath = 'server.status_label';
    dash.addWidget(label, 0, 1);

    var label = new Dashboards.LabelWidget();
    label.dataSource = 'mock-data';
    label.dataPath = 'server.status';
    dash.addWidget(label, 1, 1);

    var label = new Dashboards.LabelWidget();
    label.dataSource = 'mock-data';
    label.dataPath = 'server.status_text';
    dash.addWidget(label, 2, 1, 3, 1);


    var biaxialSeries =
        [
            {
                name: 'East Region',
                dataPath: 'chart.data',
                valuePath: 'number',
                coordPath: 'value',
                labelPath: 'label',
                radiusPath: 'price',
            },
            {
                name: 'West Region',
                dataPath: 'chart.data',
                valuePath: 'price',
                coordPath: 'number',
                labelPath: 'dept',
                radiusPath: 'value',
            }];

    var candlestickSeries = [
        {
            name: 'East Region',
            dataPath: 'chart.data',
            labelPath: 'label',
            valuePath: "index",
            openPath: 'open',
            closePath: 'close',
            lowPath: 'low',
            highPath: "high",
        },
        {
            name: 'West Region',
            dataPath: 'chart.data',
            labelPath: 'label',
            valuePath: "index",
            openPath: 'open',
            closePath: 'close',
            lowPath: 'low',
            highPath: "high",
        }];

    var funnelSeries = [
        {
            name: 'Pipeline',
            dataPath: 'chart.data',
            valuePath: 'value',
            labelPath: 'dept'
        }
    ];

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Area;
    chart.dataSource = 'chart-data';
    chart.series = biaxialSeries;
    dash.addWidget(chart, 0, 2, 6, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Bar;
    chart.dataSource = 'chart-data';
    chart.series = biaxialSeries;
    dash.addWidget(chart, 0, 5, 6, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Bubble;
    chart.dataSource = 'chart-data';
    chart.series = biaxialSeries;
    dash.addWidget(chart, 0, 8, 6, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Candlestick;
    chart.dataSource = 'chart-data';
    chart.series = candlestickSeries;
    chart.showLegend = false;
    dash.addWidget(chart, 0, 11, 6, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Line;
    chart.dataSource = 'chart-data';
    chart.series = biaxialSeries;
    dash.addWidget(chart, 0, 14, 6, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Scatter;
    chart.dataSource = 'chart-data';
    chart.series = biaxialSeries;
    dash.addWidget(chart, 0, 17, 6, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Pie;
    chart.dataSource = 'chart-data';
    chart.series = biaxialSeries;
    dash.addWidget(chart, 0, 20, 3, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Radar;
    chart.dataSource = 'chart-data';
    chart.series = biaxialSeries;
    chart.areaOpacity = 0.5;
    dash.addWidget(chart, 3, 20, 3, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Funnel;
    chart.dataSource = 'chart-data';
    chart.series = funnelSeries;
    dash.addWidget(chart, 0, 23, 3, 3);

    var chart = new Dashboards.ChartWidget();
    chart.chartType = Dashboards.ChartType.Tower;
    chart.dataSource = 'chart-data';
    chart.series = biaxialSeries;
    dash.addWidget(chart, 3, 23, 3, 3);


    const gauge = new Dashboards.GaugeWidget();
    gauge.gaugeType = Dashboards.GaugeType.Vertical;
    gauge.horizontalMargin = 50; // Slims down the vertical bar
    gauge.verticalMargin = 10;
    gauge.dataSource = 'mock-data';
    gauge.dataPath = 'data';
    gauge.valuePath = 'value';
    gauge.minPath = 'min';
    gauge.maxPath = 'max';
    dash.addWidget(gauge, 0, 26, 1, 1);

    const gauge1 = new Dashboards.GaugeWidget();
    gauge1.gaugeType = Dashboards.GaugeType.Horizontal;
    gauge1.verticalMargin = 50; // Slims down the horizontal bar
    gauge1.horizontalMargin = 10;
    gauge1.dataSource = 'mock-data';
    gauge1.dataPath = 'data';
    gauge1.valuePath = 'value';
    gauge1.minPath = 'min';
    gauge1.maxPath = 'max';
    gauge1.targetPath = 'target';
    dash.addWidget(gauge1, 1, 26, 1, 1);

    const gauge2 = new Dashboards.GaugeWidget();
    gauge2.gaugeType = Dashboards.GaugeType.Semicircle;
    gauge2.verticalMargin = 0;
    gauge2.horizontalMargin = 0;
    gauge2.dataSource = 'mock-data';
    gauge2.dataPath = 'data';
    gauge2.valuePath = 'value';
    gauge2.minPath = 'min';
    gauge2.maxPath = 'max';
    gauge2.targetPath = 'target';
    dash.addWidget(gauge2, 2, 26, 1, 1);

    var propGrid = new Dashboards.PropertyGridWidget();
    propGrid.dataSource = 'chart-data';
    propGrid.dataPath = 'chart.data.3';
    dash.addWidget(propGrid, 4, 26, 2, 3);

    const gauge3 = new Dashboards.GaugeWidget();
    gauge3.gaugeType = Dashboards.GaugeType.Circle;
    gauge3.verticalMargin = 0;
    gauge3.horizontalMargin = 0;
    gauge3.dataSource = 'mock-data';
    gauge3.dataPath = 'data';
    gauge3.valuePath = 'value';
    gauge3.minPath = 'min';
    gauge3.maxPath = 'max';
    gauge3.targetPath = 'target';
    dash.addWidget(gauge3, 0, 27, 1, 1);

    const clock = new Dashboards.ClockWidget();
    clock.clockType = Dashboards.ClockType.Analog;
    clock.timeZone = 5;
    dash.addWidget(clock, 2, 27, 1, 1);

    const clock1 = new Dashboards.ClockWidget();
    clock1.clockType = Dashboards.ClockType.Digital;
    dash.addWidget(clock1, 0, 28, 1, 1);

    var t1 = window.Temporal.Now.zonedDateTimeISO();
    const timer = new Dashboards.ClockWidget();
    timer.timerType = Dashboards.TimerType.Down;
    var t2 = t1.add({ minutes: 5, seconds: 15 });
    timer.value = t2.toString();
    dash.addWidget(timer, 1, 28, 1, 1);

    const timer1 = new Dashboards.ClockWidget();
    timer1.timerType = Dashboards.TimerType.Up;
    var t2 = t1.add({ minutes: -5, seconds: -15 });
    timer1.value = t2.toString();
    dash.addWidget(timer1, 2, 28, 1, 1);

    var grid = new Dashboards.GridWidget();
    grid.dataSource = 'chart-data';
    grid.dataPath = 'chart.data';
    grid.keyColumn = "index";
    dash.addWidget(grid, 0, 29, 3, 2);

    var diagram = new Dashboards.DiagramWidget();
    diagram.dataSource = 'mock-data';
    diagram.dataPath = 'diagram.json';
    dash.addWidget(diagram, 3, 29, 3, 2);

    var calendar = new Dashboards.CalendarWidget();
    calendar.dataSource = 'mock-data';
    calendar.dataPath = 'calendar.json';
    //PROBLEM dash.addWidget(calendar, 0, 31, 3, 2);

    var map = new Dashboards.MapWidget();
    map.dataSource = 'mock-data';
    map.dataPath = 'map';
    dash.addWidget(map, 3, 31, 3, 2);

    mockSource.refresh();
    chartSource.refresh();

    dash.mode = Dashboards.DashboardMode.Edit;
}

// charts
var labels = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

var series = new Collections.ObservableCollection(
    [
        new Charting.BarSeries([2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24], labels),
        new Charting.BarSeries([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], labels),
        new Charting.BarSeries([2, 8, 13, 15, 13, 8, 2, 8, 13, 15, 13, 8], labels)
    ]);


var chartEl = document.getElementById('areaChart');
chartEl.width = chartEl.offsetParent.clientWidth;
chartEl.height = chartEl.offsetParent.clientHeight;
var areaChart = new Controls.AreaChart(chartEl);
areaChart.series = series;

var chartEl = document.getElementById('barChart');
chartEl.width = chartEl.offsetParent.clientWidth;
chartEl.height = chartEl.offsetParent.clientHeight;
var barChart = new Controls.BarChart(chartEl);
barChart.series = series;

var series3D = new Charting.PointSeries3D(
    new Collections.List
        ([
            new Charting.Point3D(0.32, 81, 9.5 * 10),
            new Charting.Point3D(0.39, 66, 7.8 * 10),
            new Charting.Point3D(0.75, 65, 7.6 * 10),
            new Charting.Point3D(0.49, 60, 7.1 * 10)
        ]),
    new Collections.List(["Germany", "France", "UK", "Italy"]));

var data = new Collections.ObservableCollection();
data.add(series3D);

var chartEl = document.getElementById('bubbleChart');
chartEl.width = chartEl.offsetParent.clientWidth;
chartEl.height = chartEl.offsetParent.clientHeight;
var bubbleChart = new Controls.BubbleChart(chartEl);
bubbleChart.series = data;


//   open    high  low  close 
var stockData = [
    [15.99, 16.07, 15.80, 15.94],
    [15.93, 16.03, 15.89, 15.97],
    [15.97, 16.43, 15.94, 16.40],
    [16.36, 16.52, 16.34, 16.46],
    [16.44, 16.47, 16.23, 16.38]
];

//open, close, low, high,

var dataList = new Collections.List();
for (var i = 0; i < 5; i++) {
    var date = new Date(new Date().getFullYear(), new Date().getMonth());
    var dataItem = new Charting.StockPrice(stockData[i][0], stockData[i][3], stockData[i][2], stockData[i][1], new Date(date.setDate(1 + i)));
    dataList.add(dataItem);
}

var stockSeries = new Charting.StockPriceSeries(dataList);
stockSeries.customDateTimeFormat = '{"day":"2-digit"}';
var data = new Collections.ObservableCollection();
data.add(stockSeries);

var chartEl = document.getElementById('candlestickChart');
chartEl.width = chartEl.offsetParent.clientWidth;
chartEl.height = chartEl.offsetParent.clientHeight;
var candlestickChart = new Controls.CandlestickChart(chartEl);

candlestickChart.series = data;

var values = new Collections.List([70, 60, 50, 30, 20, 15, 10, 4]);
var labels = new Collections.List(["Unqualified prospects", "Leads", "Initial communication",
    "Customer evaluation", "Negotiation", "Purchase order received", "Delivery", "Payment"])

var funnelhartEl = document.getElementById('funnelChart');
funnelhartEl.width = funnelhartEl.offsetParent.clientWidth;
funnelhartEl.height = funnelhartEl.offsetParent.clientHeight;
var funnelChart = new Controls.FunnelChart(funnelhartEl);
funnelChart.series = new Charting.SimpleSeries(values, labels);

var series1 = new Charting.Series2D(
    new Collections.List([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
    new Collections.List([0, 17, 22, 13, 4, 15, 26, 7, 28, 29, 10, 19]),
    labels
);

var chartEl = document.getElementById('lineChart');
chartEl.width = chartEl.offsetParent.clientWidth;
chartEl.height = chartEl.offsetParent.clientHeight;
var lineChart = new Controls.LineChart(chartEl);
lineChart.series.add(series1);

var pieChartEl = document.getElementById('pieChart');
pieChartEl.width = pieChartEl.offsetParent.clientWidth * 0.9;
pieChartEl.height = pieChartEl.offsetParent.clientHeight * 0.9;
var pieChart = new Controls.PieChart(pieChartEl);
var values = new Collections.List([20.00, 30.00, 10.00, 40.00]);
pieChart.series = new Charting.PieSeries(
    values,
    new Collections.List(["20", "30", "10", "40"]),
    new Collections.List(["2015", "2016", "2017", "2018"]));

var radarChartEl = document.getElementById('radarChart');
radarChartEl.width = radarChartEl.offsetParent.clientWidth;
radarChartEl.height = radarChartEl.offsetParent.clientHeight;
var radarChart = new Controls.RadarChart(radarChartEl);

var data = new Collections.ObservableCollection();
var series1 = new Charting.SimpleSeries(
    new Collections.List([20, 30, 43, 40, 44, 37, 35, 51]),
    new Collections.List(["20", "30", "43", "40", "44", "37", "35", "51"]));
data.add(series1);
radarChart.series = data;
radarChart.areaOpacity = 0.6;

var chartEl = document.getElementById('towerChart');
chartEl.width = chartEl.offsetParent.clientWidth;
chartEl.height = chartEl.offsetParent.clientHeight;
var towerChart = new Controls.TowerChart(chartEl);
var leftSeries = new Charting.EventSeries(
    new Collections.List([
        new Charting.ChartEvent(0, 1, 3),
        new Charting.ChartEvent(2, 1, 2)
    ]));
towerChart.leftSeries = leftSeries;

var rightSeries = new Charting.EventSeries(new Collections.List([new Charting.ChartEvent(1, 1, 2)]));
towerChart.rightSeries = rightSeries;


// diagram
var diagramView = MindFusion.Diagramming.DiagramView.create(document.getElementById("diagram"));
diagram = diagramView.diagram;
diagram.shadowsStyle = Diagramming.ShadowsStyle.None;

var node = diagram.factory.createShapeNode(5, 5, 30, 30);
node.text = "ShapeNode";
var node = diagram.factory.createContainerNode(70, 5, 30, 30);
node.text = "Container";
var table = diagram.factory.createTableNode(130, 5, 30, 30);
table.redimTable(5, 5);
table.text = "Table";
var node = diagram.factory.createSvgNode(new Drawing.Rect(5, 45, 30, 30));
node.transparent = true;
var content = new Diagramming.SvgContent();
content.parse("../assets/car1.svg");
node.content = content;
var node1 = new MindFusion.Diagramming.ControlNode(diagramView);
node1.template = `<p>ControlNode</p><button>Button</button>`;
node1.bounds = new Drawing.Rect(70, 45, 30, 30);
diagram.addItem(node1);
var link = diagram.factory.createDiagramLink(diagram.nodes[0], node1);
link.shape = Diagramming.LinkShape.Bezier;
link.route();
var json = diagram.toJson();
console.log(json);

var palette = MindFusion.Diagramming.Controls.Palette.create(document.getElementById("palette"));
palette.addCategory("Flowchart Shapes");
var shapes = ["Start", "Input", "Process", "Decision"]
for (var i = 0; i < shapes.length; ++i) {
    var node = new MindFusion.Diagramming.ShapeNode();
    node.shape = shapes[i];
    palette.addItem(node, "Flowchart Shapes", shapes[i]);
}

palette.addCategory("Data Shapes");
var shapes = ["Database", "Input", "Delay", "Document", "ManualOperation"];
for (var i = 0; i < shapes.length; ++i) {
    var node = new MindFusion.Diagramming.ShapeNode();
    node.shape = shapes[i];
    palette.addItem(node, "Data Shapes", shapes[i]);
}

palette.addCategory("BPMN Shapes");
var shapes = ["BpmnStartLink", "BpmnIntermediateLink", "BpmnEndLink",
    "BpmnStartMessage", "BpmnIntermediateMessage", "BpmnEndMessage"];
for (var i = 0; i < shapes.length; ++i) {
    var node = new MindFusion.Diagramming.ShapeNode();
    node.shape = shapes[i];
    palette.addItem(node, "BPMN Shapes", shapes[i]);
}


var overview = MindFusion.Diagramming.Overview.create(document.getElementById("overview"));
overview.diagramView = diagramView;

// planner
var calendars = [];

var resource = new Scheduling.Contact();
resource.firstName = "Emmy";
resource.lastName = "Noether";

var resource1 = new Scheduling.Contact();
resource1.firstName = "Ernest";
resource1.lastName = "Henley";

// Sample appointments
var now = new Date();
var item1 = new Scheduling.Item();
item1.subject = "Sprint Planning";
item1.startTime = new Scheduling.DateTime(new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 0));
item1.endTime = new Scheduling.DateTime(new Date(now.getFullYear(), now.getMonth(), now.getDate(), 11, 0));

var item2 = new Scheduling.Item();
item2.subject = "Design Review";
item2.startTime = new Scheduling.DateTime(new Date(now.getFullYear(), now.getMonth(), now.getDate(), 13, 0));
item2.endTime = new Scheduling.DateTime(new Date(now.getFullYear(), now.getMonth(), now.getDate(), 15, 30));

var item3 = new Scheduling.Item();
item3.subject = "Quarterly Sync";
item3.startTime = new Scheduling.DateTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 10, 0));
item3.endTime = new Scheduling.DateTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12, 0));

var calMonth = new Scheduling.Calendar(document.getElementById("calendar_month"));
calMonth.theme = theme;
calMonth.schedule.items.add(item1);
calMonth.schedule.items.add(item2);
calMonth.schedule.items.add(item3);
calMonth.render();
calendars.push(calMonth);

var calMonthRange = new Scheduling.Calendar(document.getElementById("calendar_monthrange"));
calMonthRange.currentView = Scheduling.CalendarView.MonthRange;
calMonthRange.theme = theme;
calMonthRange.schedule.items.add(item1);
calMonthRange.schedule.items.add(item2);
calMonthRange.schedule.items.add(item3);
calMonthRange.render();
calendars.push(calMonthRange);

var calWeek = new Scheduling.Calendar(document.getElementById("calendar_week"));
calWeek.currentView = Scheduling.CalendarView.WeekRange;
calWeek.theme = theme;
calWeek.schedule.items.add(item1);
calWeek.schedule.items.add(item2);
calWeek.render();
calendars.push(calWeek);

var calList = new Scheduling.Calendar(document.getElementById("calendar_list"));
calList.currentView = Scheduling.CalendarView.List;
calList.theme = theme;
calList.schedule.contacts.add(resource);
calList.schedule.contacts.add(resource1);
calList.contacts.add(resource);
calList.contacts.add(resource1);
calList.groupType = Scheduling.GroupType.GroupByContacts;
calList.schedule.items.add(item1);
calList.schedule.items.add(item2);
calList.schedule.items.add(item3);
calList.render();
calendars.push(calList);

var calTimetable = new Scheduling.Calendar(document.getElementById("calendar_timetable"));
calTimetable.currentView = Scheduling.CalendarView.Timetable;
calTimetable.theme = theme;
calTimetable.schedule.contacts.add(resource);
calTimetable.schedule.contacts.add(resource1);
calTimetable.contacts.add(resource);
calTimetable.contacts.add(resource1);
calTimetable.groupType = Scheduling.GroupType.GroupByContacts;
calTimetable.schedule.items.add(item1);
calTimetable.schedule.items.add(item2);
calTimetable.render();
calendars.push(calTimetable);

var calResource = new Scheduling.Calendar(document.getElementById("calendar_resource"));
calResource.currentView = Scheduling.CalendarView.ResourceView;
calResource.theme = theme;
calResource.schedule.contacts.add(resource);
calResource.schedule.contacts.add(resource1);
calResource.contacts.add(resource);
calResource.contacts.add(resource1);
calResource.groupType = Scheduling.GroupType.GroupByContacts;
calResource.schedule.items.add(item1);
calResource.schedule.items.add(item2);
calResource.schedule.items.add(item3);
calResource.render();
calendars.push(calResource);



//grid
var columns = [];

var column1 = new DataViews.GridColumn("index");
column1.dataType = DataViews.IntegerType;
column1.editable = false;
column1.caption = "#";
columns.push(column1);

var column2 = new DataViews.GridColumn("name");
column2.dataType = DataViews.StringType;
column2.caption = "Name";
columns.push(column2);

var column3 = new DataViews.GridColumn("state");
column3.dataType = DataViews.LookupType;
column3.caption = "State";
column3.metaData.set("values", states.map(s => [s["Name"]]));
columns.push(column3);

var column4 = new DataViews.GridColumn("registered");
column4.dataType = DataViews.DateType;
column4.caption = "Registered";
column4.metaData.set("customEditor", {
    "autoComplete": true,
    "allowEmptyInput": true
});
columns.push(column4);

var column5 = new DataViews.GridColumn("tickets");
column5.dataType = DataViews.IntegerType;
column5.caption = "Tickets";
columns.push(column5);

var column6 = new DataViews.GridColumn("winnings");
column6.dataType = DataViews.CurrencyType;
column6.caption = "Winnings";
columns.push(column6);

var grid = new DataViews.Grid(document.getElementById("grid"));
grid.model = new DataViews.ArrayModel(participants.slice(0, 100), columns, "index");
grid.render();
grid.width = "98%";

var propGrid = new DataViews.PropertyGrid(document.getElementById("propgrid"));
propGrid.showAllProperties = true;
propGrid.showReadonlyProperties = false;
propGrid.selectedObject = grid;
propGrid.render();

//ui
var accordion = new UI.Accordion(document.getElementById("accordion"));
var item = new UI.AccordionItem("AccordionItem1");
item.template = "<div class='template'>Content 1</div>";
accordion.items.add(item);
var item = new UI.AccordionItem("AccordionItem2");
item.template = "<div class='template'>Content 2</div>";
accordion.items.add(item);
accordion.render();

var windowHost = new UI.WindowHost(document.getElementById("windowhost"));
var window1 = new UI.Window();
window1.left = "10%";
window1.top = "10%";
window1.title = "Window1";
window1.template = "<div>Window1 Content</>";
windowHost.windows.add(window1);
var window2 = new UI.Window();
window2.title = "Window2";
window2.template = "<div>Window2 Content</>";
windowHost.windows.add(window2);
var window3 = new UI.Window();
window3.title = "Window3";
window3.template = "<div>Window3 Content</>";
windowHost.windows.add(window3);
windowHost.render();
windowHost.windows.items()[1].maximize();
windowHost.windows.items()[2].minimize();

var tabControl = new UI.TabControl(document.getElementById("tabcontrol"));
tabControl.setHeight("100%");
var tab1 = new UI.TabPage("tab1");
tab1.template = "<div>Tab1 Content</>";
tabControl.tabs.add(tab1);
var tab2 = new UI.TabPage("tab2");
tab2.template = "<div>Tab2 Content</>";
tabControl.tabs.add(tab2);
tabControl.render();
var host = tabControl;


var list = new UI.ListView(document.getElementById("list"));
list.fromObject(states.map(s => { return { title: s.Name } }));
list.render();

var treeData = [
    {
        title: "Parent 1",
        items: [{ title: "Child 1.1" }, { title: "Child 1.2" }]

    },
    {
        title: "Parent 2",
        items: [{ title: "Child 2.1" }, { title: "Child 2.2" }]

    },
    {
        title: "Parent 3",
        items: [{ title: "Child 3.1" }, { title: "Child 3.2" }, { title: "Child 3.3" }]

    }];
var tree = new UI.TreeView(document.getElementById("tree"));
tree.fromObject(treeData);
tree.render();

var checklist = new UI.CheckListBox(document.querySelector("#checklist"));
checklist.mode = UI.CheckListBoxType.Flags;
checklist.values = reverseMap(new Map(Object.entries(UI.TooltipPosition)));
checklist.render();

var cal = new UI.Calendar(document.querySelector("#calendar_ui"));
cal.render();

var dp = new UI.DateTimePicker(document.querySelector("#dtpicker"));
dp.render();
dp.value = new Date();

var imgpicker = new UI.ImagePicker(document.getElementById("imgpicker"));
imgpicker.render();

var menu = new UI.Menu(document.getElementById("menu"));
menu.left = "10px";
menu.top = "10px";
for (var i = 0; i < 5; i++) {
    var item = new UI.MenuItem("MenuItem" + i.toString());
    menu.items.add(item);
    labels.items().map(l => { item.items.add(new UI.MenuItem(l)); });
}
menu.render();


var strip = new UI.ToolStrip(document.getElementById("strip"));
for (var i = 0; i < 10; i++) {
    strip.items.add(new UI.ToolStripItem(UI.ToolStripItemType.Label, "ToolStripItem" + i.toString()));
    if (i % 3 == 0)
        strip.items.add(new UI.ToolStripItem(UI.ToolStripItemType.Separator));
}
strip.render();

var tip = new UI.Tooltip(document.getElementById("tooltip"), "Here is tooltip");
tip.position = UI.TooltipPosition.Center;
tip.trigger = UI.TooltipTrigger.Hover;
tip.render();


function setTheme() {
    var selectedTheme = document.getElementById("theme_db").value;
    theme = selectedTheme || "standard";

    // Resolve theme mappings for components that don't have all named themes
    // Dashboards supports: standard, light, dark
    var dbTheme = "standard";
    if (theme === "dark" || theme === "black" || theme === "modern-dark") {
        dbTheme = "dark";
    } else if (theme === "light" || theme === "modern-light") {
        dbTheme = "light";
    }

    // Mapping supports: standard, light, black, blue, business, earth, gray, green, pastel, peach
    var mapTheme = theme;
    if (theme === "dark" || theme === "modern-dark") {
        mapTheme = "black";
    } else if (theme === "modern-light") {
        mapTheme = "light";
    }

    // Switch dynamic theme stylesheets using smart folder detection
    function getThemeFolder(linkId, defaultFolder) {
        var link = document.getElementById(linkId);
        if (!link) return defaultFolder;
        var initialHref = link.getAttribute("data-initial") || link.getAttribute("href") || "";
        if (!link.getAttribute("data-initial")) {
            link.setAttribute("data-initial", initialHref);
        }
        var lastSlash = initialHref.lastIndexOf("/");
        if (lastSlash !== -1) {
            return initialHref.substring(0, lastSlash + 1);
        }
        return defaultFolder;
    }

    var mainTheme = document.getElementById("main-theme");
    if (mainTheme) {
        mainTheme.href = getThemeFolder("main-theme", "../themes/dashboards/") + dbTheme + ".css";
    }

    var themeDv = document.getElementById("theme-dv");
    if (themeDv) {
        themeDv.href = getThemeFolder("theme-dv", "../themes/grid/") + theme + ".css";
    }

    var themeSch = document.getElementById("theme-sch");
    if (themeSch) {
        themeSch.href = getThemeFolder("theme-sch", "../themes/scheduler/") + theme + ".css";
    }

    var themeUi = document.getElementById("theme-ui");
    if (themeUi) {
        themeUi.href = getThemeFolder("theme-ui", "../themes/ui/") + theme + ".css";
    }

    var themeMap = document.getElementById("theme-map");
    if (themeMap) {
        themeMap.href = getThemeFolder("theme-map", "../themes/dashboards/") + mapTheme + ".css";
    }

    var themeChart = document.getElementById("theme-chart");
    if (themeChart) {
        var chartThemeFile = "chart-standard.css";
        if (theme === "dark" || theme === "black" || theme === "modern-dark") {
            chartThemeFile = "chart-dark.css";
        } else if (theme === "light" || theme === "modern-light") {
            chartThemeFile = "chart-light.css";
        }
        themeChart.href = getThemeFolder("theme-chart", "../themes/chart/") + chartThemeFile;
    }

    

    // Propagate theme classes to body and container elements
    document.body.className = theme + " " + dbTheme;
    if (dbTheme === "dark") {
        document.body.style.backgroundColor = "#1e293b";
        document.body.style.color = "#f8fafc";
    } else if (dbTheme === "light") {
        document.body.style.backgroundColor = "#f8fafc";
        document.body.style.color = "#0f172a";
    } else {
        document.body.style.backgroundColor = "#ffffff";
        document.body.style.color = "#1E1B4B";
    }

    const containers = ["dash_p", "chart_p", "diag_p", "planner_p", "grids_p", "ui_p"];
    containers.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
            el.className = "collapsible " + theme + " " + dbTheme;
        }
    });

    // Update all components with the new theme
    function applyTheme() {
        MindFusion.Controls.ThemeManager.currentTheme = theme;
        MindFusion.Controls.Control.linkBackId = "h_link";

        // Dashboard
        if (typeof dash !== "undefined" && dash) {
            dash.theme = theme;
        }

        // Calendars
        if (typeof calendars !== "undefined" && calendars) {
            calendars.forEach(function (cal) {
                cal.theme = theme;
                cal.render();
            });
        }

        // DataViews
        if (typeof grid !== "undefined" && grid) {
            grid.theme = theme;
        }
        if (typeof propGrid !== "undefined" && propGrid) {
            propGrid.theme = theme;
        }

        // Standalone Charts
        var standaloneCharts = [
            typeof areaChart !== "undefined" ? areaChart : null,
            typeof barChart !== "undefined" ? barChart : null,
            typeof bubbleChart !== "undefined" ? bubbleChart : null,
            typeof candlestickChart !== "undefined" ? candlestickChart : null,
            typeof funnelChart !== "undefined" ? funnelChart : null,
            typeof lineChart !== "undefined" ? lineChart : null,
            typeof pieChart !== "undefined" ? pieChart : null,
            typeof radarChart !== "undefined" ? radarChart : null,
            typeof towerChart !== "undefined" ? towerChart : null
        ];
        standaloneCharts.forEach(function (chart) {
            if (chart) {
                chart.cssTheme = theme;
                if (chart.theme && chart.element) {
                    chart.theme.resolveCssStyle(chart.element, "mfc-");
                }
                chart.draw();
            }
        });

        // Diagramming
        if (typeof diagram !== "undefined" && diagram) {
            diagram.cssTheme = theme;
            if (MindFusion.Diagramming.Theme && MindFusion.Diagramming.Theme.fromId) {
                diagram.theme = MindFusion.Diagramming.Theme.fromId(theme) || null;
            }
            if (typeof diagram.invalidate === "function") {
                diagram.invalidate();
            }
        }
        if (typeof palette !== "undefined" && palette) {
            palette.theme = theme;
            if (typeof palette.invalidate === "function") {
                palette.invalidate();
            }
        }

        // UI Controls
        var uiList = [
            typeof accordion !== "undefined" ? accordion : null,
            typeof windowHost !== "undefined" ? windowHost : null,
            typeof tabControl !== "undefined" ? tabControl : null,
            typeof list !== "undefined" ? list : null,
            typeof tree !== "undefined" ? tree : null,
            typeof checklist !== "undefined" ? checklist : null,
            typeof cal !== "undefined" ? cal : null,
            typeof dp !== "undefined" ? dp : null,
            typeof imgpicker !== "undefined" ? imgpicker : null,
            typeof menu !== "undefined" ? menu : null,
            typeof strip !== "undefined" ? strip : null
        ];
        uiList.forEach(function (ctrl) {
            if (ctrl) {
                ctrl.theme = theme;
            }
        });
    }

    applyTheme();

    if (mainTheme) {
        mainTheme.onload = applyTheme;
    }
    if (themeChart) {
        themeChart.onload = applyTheme;
    }
    setTimeout(applyTheme, 50);
    setTimeout(applyTheme, 150);
}

document.getElementById("theme_db").onchange = function () {
    setTheme();
};

setTheme();

var controls = new Map();
controls.set("dash", true);
controls.set("chart", false);
controls.set("diag", false);
controls.set("planner", false);
controls.set("grids", false);
controls.set("ui", false);
controls.forEach(function (v, k) {
    var panel = document.getElementById(k + "_p");
    if (panel) {
        panel.style.display = (v) ? "block" : "none";
    }
});

var panels = [...document.querySelectorAll(".header")];
panels.forEach(function (p) {
    p.addEventListener("click", function () {
        var panel = document.getElementById(p.id + "_p");
        if (panel) {
            var isOpening = (panel.style.display !== "block");
            panel.style.display = isOpening ? "block" : "none";
            if (isOpening) {
                setTheme();
            }
        }
    });
});

