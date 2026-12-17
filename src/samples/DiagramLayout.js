var c = MindFusion.Controls;
var dr = MindFusion.Drawing;
var db = MindFusion.Dashboards;
var BarLayout = MindFusion.Charting.BarLayout;
var LabelKinds = MindFusion.Charting.LabelKinds;

var dash;


document.addEventListener("DOMContentLoaded", function () {
	dash = db.DashboardView.create(document.getElementById("dashboard"));

	// Create and add data source
	const customSource = new CustomDataSource('data');
	dash.dashboard.dataSources.add(customSource);
	dash.layout = db.DashboardLayout.Diagram;
	c.ThemeManager.currentTheme = "standard";

	// Create and add data-bound widgets
	const label = new db.LabelWidget();
	label.id = "topLabel";
	label.text = "Reusable programming libraries for web, desktop and mobile.";
	dash.addWidget(label, new dr.Rect(10, 10, 540, 26));

	const kpi = new db.KpiWidget();
	kpi.id = "salesKpi";
	kpi.dataPath = "sales.revenue";
	kpi.headerPath = "sales.product";
	kpi.dataSource = 'data';
	kpi.valueFormat = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
	dash.addWidget(kpi, new dr.Rect(10, 42, 210, 70));

	const image = new db.ImageWidget();
	image.dataSource = 'data';
	image.dataPath = 'data.images.3';
	dash.addWidget(image, 10, 230, 210, 50);

	var chart = new db.ChartWidget();
	chart.showLegend = false;
	chart.chartType = db.ChartType.Bar;
	chart.barLayout = BarLayout.Stack;
	chart.dataSource = 'data';

	var biaxialSeries =
		[
			{
				name: 'Diagramming',
				dataPath: 'chart.data',
				valuePath: 'number',
				coordPath: 'value',
				labelPath: 'label',
				radiusPath: 'price',
			},
			{
				name: 'Dashboards',
				dataPath: 'chart.data',
				valuePath: 'price',
				coordPath: 'number',
				labelPath: 'dept',
				radiusPath: 'value',
			}];

	chart.series = biaxialSeries;
	dash.addWidget(chart, new dr.Rect(230, 42, 320, 240));

	var dv = MindFusion.DataViews;
	var grid = new db.GridWidget();
	grid.dataSource = 'data';
	grid.dataPath = 'chart.data';
	grid.keyColumn = "index";

	var colIndex = new dv.GridColumn("index", dv.IntegerType);
	colIndex.caption = "#";
	colIndex.editable = false;
	var colLabel = new dv.GridColumn("label", dv.StringType);
	colLabel.caption = "Product";
	var colDept = new dv.GridColumn("dept", dv.StringType);
	colDept.caption = "Platform";
	var colPrice = new dv.GridColumn("price", dv.RealNumberType);
	colPrice.caption = "Price";
	var colValue = new dv.GridColumn("value", dv.RealNumberType);
	colValue.caption = "Value";
	var colNumber = new dv.GridColumn("number", dv.IntegerType);
	colNumber.caption = "Units";

	grid.columns = [colIndex, colLabel, colDept, colPrice, colValue, colNumber];
	dash.addWidget(grid, new dr.Rect(10, 300, 540, 180));

	const clock = new db.ClockWidget();
	clock.clockType = db.ClockType.Analog;
	clock.timeZone = 5;
	dash.addWidget(clock, new dr.Rect(10, 120, 100, 100));

	const gauge = new db.GaugeWidget();
	gauge.gaugeType = db.GaugeType.Vertical;
	gauge.dataSource = 'data';
	gauge.dataPath = 'gauge';
	gauge.valuePath = 'value';
	gauge.targetPath = 'value';
	gauge.minPath = 'min';
	gauge.maxPath = 'max';
	dash.addWidget(gauge, new dr.Rect(120, 120, 100, 100));

	var calendar = new db.CalendarWidget();
	dash.addWidget(calendar, new dr.Rect(560, 10, 360, 400));

	const label2 = new db.LabelWidget();
	label2.id = "foot";
	label2.text = "Includes diagramming components for WPF, WinForms, Java, ASP.NET MVC, Blazor, JavaScript, .NET MAUI, WinUI 3, Android, iOS, ActiveX";
	dash.addWidget(label2, new dr.Rect(560, 420, 360, 60));

	// Force the data source to load data and notify widgets
	customSource.refresh();

	dash.mode = db.DashboardMode.View;
});

document.getElementById("mode").addEventListener("change", (e) => {
	dash.mode = e.target.value;
});

