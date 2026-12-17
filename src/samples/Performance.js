var c = MindFusion.Controls;
var dv = MindFusion.DataViews;
var db = MindFusion.Dashboards;
var ch = MindFusion.Charting;
var m = MindFusion.Mapping;

var dash;
var pieSeries =
	[
		{
			name: 'Temperature',
			dataPath: 'billing_summary.spend_by_service',
			valuePath: 'amount',
			labelPath: 'service',
		}
	];

var lineSeries = [
	{
		name: 'CPU Load (%)',
		dataPath: 'recent_instances',
		valuePath: 'index',
		coordPath: 'cpu_load',
		labelPath: 'name',
	},
	{
		name: 'Memory Usage (%)',
		dataPath: 'recent_instances',
		valuePath: 'index',
		coordPath: 'memory_usage',
		labelPath: 'name'
	}
];


document.addEventListener("DOMContentLoaded", function () {
	dash = db.DashboardView.create(document.getElementById("dashboard"));
	dash.canvas.currentLayout.columnCount = 6;
	dash.canvas.currentLayout.rowCount = 10;
	dash.canvas.currentLayout.padding = 5;
	dash.dashboard.widgetLoaded.addEventListener((s, a) => onWidgetLoaded(s, a));
	dash.mode = db.DashboardMode.View;
	c.ThemeManager.currentTheme = "standard";

	var cloudDataSource = new CloudDataSource("data");
	dash.dashboard.dataSources.add(cloudDataSource);
	createWidgets();
});

var createWidgets = () => {

	var chart = new db.ChartWidget(db.ChartType.Line);
	chart.dataSource = 'data';
	chart.series = lineSeries;
	dash.addWidget(chart, 0, 3, 5, 5);

	var chart = new db.ChartWidget(db.ChartType.Pie);
	chart.dataSource = 'data';
	chart.series = pieSeries;
	dash.addWidget(chart, 5, 7, 3, 5);

	var kpi = new db.KpiWidget();
	kpi.cssClass = "primary";
	kpi.dataSource = 'data';
	kpi.dataPath = 'resource_counts.total_virtual_machines';
	kpi.headerText = 'Total Virtual Machines';
	kpi.headerFontSize = "10px";
	dash.addWidget(kpi, 0, 0, 1, 3);

	var kpi = new db.KpiWidget();
	kpi.cssClass = "secondary";
	kpi.dataSource = 'data';
	kpi.dataPath = 'resource_counts.active_instances';
	kpi.headerText = 'Active Instances';
	kpi.headerFontSize = "10px";
	kpi.changePath = 'resource_counts.total_virtual_machines';
	dash.addWidget(kpi, 1, 0, 1, 3);

	var kpi = new db.KpiWidget();
	kpi.dataSource = 'data';
	kpi.dataPath = 'resource_counts.storage_buckets';
	kpi.headerText = 'Storage Buckets';
	kpi.headerFontSize = "10px";
	dash.addWidget(kpi, 2, 0, 1, 3);

	var kpi = new db.KpiWidget();
	kpi.dataSource = 'data';
	kpi.dataPath = 'resource_counts.kubernetes_clusters';
	kpi.headerText = 'Kubernetes Clusters';
	kpi.headerFontSize = "10px";
	dash.addWidget(kpi, 3, 0, 1, 3);

	var gauge = new db.GaugeWidget(db.GaugeType.Circle);
	gauge.dataSource = 'data';
	gauge.dataPath = 'resource_counts';
	gauge.valuePath = 'active_instances';
	gauge.minValue = 0;
	gauge.maxPath = 'total_virtual_machines';
	dash.addWidget(gauge, 4, 0, 1, 3);

	var map = new db.MapWidget();
	map.baseMap.urlTemplate = "https://api.mapbox.com/styles/v1/mapbox/streets-v11/tiles/256/{z}/{x}/{y}?access_token=pk.eyJ1IjoibWluZGZ1c2lvbiIsImEiOiJjanN2dW5wN2IwMjF1NDVvNW9wd2ZxdTNoIn0.efAVNgUrFEExcjcXiR17Lw";
	map.baseMap.attribution = "? <a href='https://www.mapbox.com/about/maps/'>Mapbox</a> ? <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a> <strong><a href='https://www.mapbox.com/map-feedback/' target='_blank'>Improve this map</a></strong>";
	map.location = "33.448376, -112.074036";
	map.zoomFactor = 6;
	dash.addWidget(map, 5, 0, 3, 7);

	var grid = new db.GridWidget();
	grid.dataSource = 'data';
	grid.dataPath = 'recent_instances';
	grid.keyColumn = "id";
	var columns = [];
	var column = new dv.GridColumn("name");
	column.dataType = dv.StringType;
	column.caption = "Name";
	column.width = 125;
	columns.push(column);
	var column = new dv.GridColumn("type");
	column.dataType = dv.StringType;
	column.caption = "Type";
	column.width = 85;
	columns.push(column);
	var column = new dv.GridColumn("launch_time");
	column.dataType = dv.StringType;
	column.caption = "Launch Time";
	column.width = 120;
	columns.push(column);
	var column = new dv.GridColumn("ip_address");
	column.dataType = dv.StringType;
	column.caption = "IP Address";
	column.width = 95;
	columns.push(column);
	var column = new dv.GridColumn("status");
	column.dataType = dv.StringType;
	column.caption = "Status";
	column.width = 80;
	columns.push(column);
	grid.columns = columns;
	dash.addWidget(grid, 0, 8, 5, 4);
};

var onWidgetLoaded = (sender, args) => {
	var w = args.widget;
	if (w instanceof db.GridWidget) {
		w.control.allowAppend = false;
		w.control.allowDelete = false;
		w.control.allowCellSelect = false;
	}
	if (w instanceof db.ChartWidget && w.control) {
		if (w.control instanceof ch.Controls.PieChart) {
			w.control.showLegend = true;
			w.control.legendHorizontalAlignment = ch.Components.LayoutAlignment.Far;
		} else {
			w.showDataLabels = ch.LabelKinds.None;
			var c = w.control;
			c.legendHorizontalAlignment = ch.Components.LayoutAlignment.Far;
			if (c.yAxis) {
				c.yAxis.minValue = 0;
				c.yAxis.maxValue = 100;
				c.yAxis.interval = 20;
				c.yAxis.title = "Utilization (%)";
			}
			if (c.xAxis) {
				c.xAxis.minValue = 0;
				c.xAxis.maxValue = 4;
				c.xAxis.interval = 1;
				c.xAxis.title = "Instances";
			}
			c.draw();
		}
	}
	if (w instanceof db.MapWidget) {
		var mark = new m.Marker(new m.LatLong(33.048376, -112.074136));
		w.control.defaultOverlay.decorations.add(mark);
	
		var mark = new m.Marker(new m.LatLong(32.648377, -112.064236));
		w.control.defaultOverlay.decorations.add(mark);

		var mark = new m.Marker(new m.LatLong(32.448385, -113.054337));
		w.control.defaultOverlay.decorations.add(mark);

		var mark = new m.Marker(new m.LatLong(33.448396, -112.044025));
		w.control.defaultOverlay.decorations.add(mark);

		var mark = new m.Marker(new m.LatLong(33.448376, -113.094018));
		w.control.defaultOverlay.decorations.add(mark);
	}
};

class CloudDataSource extends db.DataSource {
	constructor(id, options) {
		super(id, options);
		this.data = {
			"dashboard": {
				"organization": "AlphaTech Global",
				"environment": "Production",
				"last_updated": "2026-09-01T11:15:00Z",
				"currency": "USD",
				"center": "33.448376, -112.074036"
			},
			"billing_summary": {
				"current_month_spend": 4250.75,
				"forecasted_spend": 5100.00,
				"month_over_month_change_percent": 8.4,
				"budget_limit": 6000.00,
				"spend_by_service": [
					{ "service": "Compute (EC2/VMs)", "amount": 2150.30 },
					{ "service": "Managed Databases", "amount": 1100.45 },
					{ "service": "Cloud Storage", "amount": 650.00 },
					{ "service": "Networking & CDN", "amount": 350.00 }
				]
			},
			"resource_counts": {
				"total_virtual_machines": 48,
				"active_instances": 42,
				"stopped_instances": 6,
				"databases": 12,
				"storage_buckets": 25,
				"kubernetes_clusters": 3
			},
			"system_health": {
				"global_status": "healthy",
				"regions": [
					{ "id": "eu-west-1", "name": "Europe (Ireland)", "status": "operational", "latency_ms": 14 },
					{ "id": "us-east-1", "name": "US East (N. Virginia)", "status": "operational", "latency_ms": 72 },
					{ "id": "ap-southeast-1", "name": "Asia Pacific (Singapore)", "status": "degraded_performance", "latency_ms": 185 }
				],
				"live_metrics": {
					"avg_cpu_utilization_percent": 64.2,
					"avg_memory_utilization_percent": 71.8,
					"network_ingress_gbps": 4.2,
					"network_egress_gbps": 3.8
				}
			},
			"recent_instances": [
				{
					"index": 0,
					"id": "10001",
					"name": "web-prod-01",
					"type": "t3.medium",
					"ip_address": "52.214.85.12",
					"status": "running",
					"cpu_load": 48,
					"memory_usage": 66,
					"launch_time": "2026-05-12T08:00:00Z",
					"location":"33.048376, -112.074136"
				},
				{
					"index": 1,
					"id": "10002",
					"name": "db-replica-primary",
					"type": "r6g.xlarge",
					"ip_address": "10.0.2.45",
					"status": "running",
					"cpu_load": 82,
					"memory_usage": 95,
					"launch_time": "2026-01-20T14:30:00Z",
					"location": "32.648377, -112.064236"
				},
				{
					"index": 2,
					"id": "10003",
					"name": "staging-sandbox",
					"type": "t3.micro",
					"ip_address": "34.250.12.99",
					"status": "stopped",
					"cpu_load": 0,
					"memory_usage": 0,
					"launch_time": "2026-08-30T09:15:00Z",
					"location": "32.448385, -113.054337"
				},
				{
					"index": 3,
					"id": "10004",
					"name": "web-prod-02",
					"type": "t1.micro",
					"ip_address": "34.252.01.99",
					"status": "running",
					"cpu_load": 50,
					"memory_usage": 33,
					"launch_time": "2026-07-30T09:15:00Z",
					"location": "33.448396, -112.044025"
				},
				{
					"index": 4,
					"id": "10005",
					"name": "web-prod-03",
					"type": "fx.large",
					"ip_address": "34.240.44.98",
					"status": "running",
					"cpu_load": 25,
					"memory_usage": 30,
					"launch_time": "2026-08-22T09:15:00Z",
					"location": "33.448376, -113.094018"
				}
			],
			"security_alerts": [
				{
					"severity": "critical",
					"title": "Unrestricted SSH Access (Port 22)",
					"resource": "security-group-default",
					"detected_at": "2026-09-01T10:05:00Z"
				},
				{
					"severity": "warning",
					"title": "MFA Not Enabled on Root Account",
					"resource": "iam-root",
					"detected_at": "2026-08-28T06:00:00Z"
				}
			]
		};
	}

	async load() {
		return this.data;
	}
}




