var c = MindFusion.Controls;
var dv = MindFusion.DataViews;
var db = MindFusion.Dashboards;


var dash;
var liveDataSource = null;
var biaxialSeries =
	[
		{
			name: 'Telemetry Stream',
			dataPath: 'stream',
			valuePath: 'random',
			coordPath: 'pressure_psi',
			labelPath: 'pressure_psi',
		}
	];



document.addEventListener("DOMContentLoaded", function () {
	dash = db.DashboardView.create(document.getElementById("dashboard"));
	dash.canvas.currentLayout.columnCount = 4;
	dash.canvas.currentLayout.rowCount = 10;
	dash.canvas.currentLayout.padding = 5;
	dash.dashboard.widgetLoaded.addEventListener((s, a) => onWidgetLoaded(s, a));
	dash.mode = db.DashboardMode.View;
	c.ThemeManager.currentTheme = "dark";
});

var createWidgets = () => {

	var label = new db.LabelWidget();
	label.cssClass = "category-label";
	label.text = new Intl.DateTimeFormat('en-US', { dateStyle: 'full' }).format(new Date());
	dash.addWidget(label, 1, 0, 2);

	var label = new db.LabelWidget();
	label.cssClass = "category-label";
	label.dataSource = "data";
	label.dataPath = "machines.0.id";
	dash.addWidget(label, 1, 1);

	var label = new db.LabelWidget();
	label.cssClass = "category-label";
	label.dataSource = "data";
	label.dataPath = "machines.1.id";
	dash.addWidget(label, 2, 1);

	var label = new db.LabelWidget();
	label.cssClass = "category-label";
	label.dataSource = "data";
	label.dataPath = "machines.2.id";
	dash.addWidget(label, 3, 1);

	const clock = new db.ClockWidget(db.ClockType.Digital);
	clock.timeZone = 5;
	dash.addWidget(clock, 3, 0);

	var grid = new db.GridWidget();
	grid.id = "mgrid";
	grid.dataSource = 'data';
	grid.dataPath = 'machines';
	grid.keyColumn = "index";
	var columns = [];
	var column = new dv.GridColumn("id");
	column.dataType = dv.StringType;
	column.caption = "ID";
	column.width = 75;
	columns.push(column);
	var column = new dv.GridColumn("type");
	column.dataType = dv.StringType;
	column.caption = "Type";
	column.width = 110;
	columns.push(column);
	grid.columns = columns;
	dash.addWidget(grid, 0, 2, 1, 4);

	var kpi = new db.KpiWidget();
	kpi.dataSource = 'data';
	kpi.dataPath = 'workload.status';
	kpi.headerPath = 'workload.label';
	kpi.valueFormat = new Intl.NumberFormat("en-US", { style: "percent" });
	kpi.headerFontSize = "15px";
	dash.addWidget(kpi, 0, 0, 1, 2);


	var chart = new db.ChartWidget(db.ChartType.Radar);
	chart.dataSource = 'data';
	chart.series = biaxialSeries;
	dash.addWidget(chart, 0, 6, 1, 4);

	var gauge = new db.GaugeWidget(db.GaugeType.Horizontal);
	gauge.dataSource = 'data';
	gauge.dataPath = 'machines.0';
	gauge.valuePath = 'currentTemp';
	gauge.minValue = -100;
	gauge.maxValue = 100;
	dash.addWidget(gauge, 1, 2);

	var gauge = new db.GaugeWidget(db.GaugeType.Horizontal);
	gauge.dataSource = 'data';
	gauge.dataPath = 'machines.1';
	gauge.valuePath = 'currentTemp';
	gauge.minValue = -500;
	gauge.maxValue = 500;
	dash.addWidget(gauge, 2, 2);

	var gauge = new db.GaugeWidget(db.GaugeType.Horizontal);
	gauge.dataSource = 'data';
	gauge.dataPath = 'machines.2';
	gauge.valuePath = 'currentTemp';
	gauge.minValue = -100;
	gauge.maxValue = 100;
	dash.addWidget(gauge, 3, 2, 1, 1);

	var gauge = new db.GaugeWidget(db.GaugeType.Circle);
	gauge.dataSource = 'data';
	gauge.dataPath = 'machines.0';
	gauge.valuePath = 'currentPressure';
	gauge.minValue = -100;
	gauge.maxValue = 100;
	dash.addWidget(gauge, 1, 3, 1, 2);

	var gauge = new db.GaugeWidget(db.GaugeType.Circle);
	gauge.dataSource = 'data';
	gauge.dataPath = 'machines.1';
	gauge.valuePath = 'currentPressure';
	gauge.minValue = -100;
	gauge.maxValue = 100;
	dash.addWidget(gauge, 2, 3, 1, 2);

	var gauge = new db.GaugeWidget(db.GaugeType.Circle);
	gauge.dataSource = 'data';
	gauge.dataPath = 'machines.2';
	gauge.valuePath = 'currentPressure';
	gauge.minValue = -100;
	gauge.maxValue = 100;
	dash.addWidget(gauge, 3, 3, 1, 2);

	var label = new db.LabelWidget();
	label.cssClass = "status-label";
	label.dataSource = 'data';
	label.dataPath = 'machines.0.currentStatus';
	dash.addWidget(label, 1, 5);

	var label = new db.LabelWidget();
	label.cssClass = "status-label";
	label.dataSource = 'data';
	label.dataPath = 'machines.1.currentStatus';
	dash.addWidget(label, 2, 5);

	var label = new db.LabelWidget();
	label.cssClass = "status-label";
	label.dataSource = 'data';
	label.dataPath = 'machines.2.currentStatus';
	dash.addWidget(label, 3, 5);


	var grid = new db.GridWidget();
	grid.dataSource = 'data';
	grid.dataPath = 'stream';
	grid.keyColumn = "index";
	var columns = [];
	var column = new dv.GridColumn("timestamp");
	column.dataType = dv.StringType;
	column.caption = "Timestamp";
	column.width = 95;
	columns.push(column);
	var column = new dv.GridColumn("id");
	column.dataType = dv.StringType;
	column.caption = "ID";
	column.width = 80;
	columns.push(column);
	var column = new dv.GridColumn("type");
	column.dataType = dv.StringType;
	column.caption = "Type";
	column.width = 115;
	columns.push(column);
	var column = new dv.GridColumn("temperature_celsius");
	column.dataType = dv.StringType;
	column.caption = "Temp (°C)";
	column.width = 85;
	columns.push(column);
	var column = new dv.GridColumn("pressure_psi");
	column.dataType = dv.StringType;
	column.caption = "Pressure";
	column.width = 80;
	columns.push(column);
	var column = new dv.GridColumn("vibration_amplitude");
	column.dataType = dv.StringType;
	column.caption = "Vibration";
	column.width = 80;
	columns.push(column);
	var column = new dv.GridColumn("status");
	column.dataType = dv.StringType;
	column.caption = "Status";
	column.width = 85;
	columns.push(column);
	grid.columns = columns;
	dash.addWidget(grid, 1, 6, 3, 4);
};

var onWidgetLoaded = (sender, args) => {
	var w = args.widget;
	if (w instanceof db.GridWidget) {
		w.control.allowAppend = false;
		w.control.allowDelete = false;
		w.control.allowScroll = false;
		w.control.theme = "dark";
	}
};

class LiveDataSource extends db.DataSource {
	constructor(id, options) {
		super(id, options);
		this.data = {
			workload: {
				status: 1,
				label: "workload"
			},
			machines: MACHINES,
			stream: []
		};
	}

	update(data) {

		this.data.stream.push(...data);
		if (this.data.stream.length > 50)
			this.data.stream = this.data.stream.slice(0, -35);
	}

	async load() {
		return this.data;
	}
}


// Configuration for the simulated machines
const MACHINES = [
	{ id: "MCH-001", type: "CNC Mill", baseTemp: 45, maxTemp: 100, currentTemp: 0 },
	{ id: "MCH-002", type: "Injection Molder", baseTemp: 180, maxTemp: 240, currentTemp: 0 },
	{ id: "MCH-003", type: "Robotic Arm", baseTemp: 35, maxTemp: 75, currentTemp: 0 },
];

// Helper to generate bounded random data
function generateMetric(current, base, max, volatility) {
	// Minor random fluctuation
	const change = (Math.random() - 0.5) * volatility;
	let next = current + change;

	// 1% chance of a sudden operational spike or drop
	if (Math.random() < 0.01) {
		next += (Math.random() - 0.5) * (volatility * 5);
	}

	// Ensure value stays within realistic machine limits
	if (next < base) next = base + Math.random();
	if (next > max) next = max - Math.random();

	return parseFloat(next.toFixed(2));
}

var i = 0;

/**
 * Starts the real-time machine data simulator.
 * @param {Function} onDataCallback - Handles incoming data packets.
 * @param {number} intervalMs - Frequency of data generation in milliseconds.
 */
function startMachineSimulator(onDataCallback, intervalMs = 1000) {
	// Initialize internal state for each machine
	const states = MACHINES.map(m => ({
		...m,
		currentTemp: m.baseTemp,
		currentPressure: 35 // Base PSI
	}));

	console.log("🏭 Machine Data Simulation Started...");

	// Start the real-time generation loop
	const timerId = setInterval(() => {
		states.forEach(machine => {
			// Update telemetry variables dynamically
			machine.timestamp = new Date().toISOString();
			machine.temperature_celsius = generateMetric(machine.currentTemp, machine.baseTemp, machine.maxTemp, 3);
			machine.pressure_psi = generateMetric(machine.currentPressure, 30, 120, 5);
			machine.vibration_amplitude = parseFloat((Math.random() * 2).toFixed(3));
			machine.random = Math.random() * 10;
			// Determine status based on thresholds
			let status = "operational";
			if (machine.currentTemp > machine.maxTemp * 0.9) {
				status = "warning";
			}
			machine.status = status;


			MACHINES.find(m => m.id == machine.id).currentTemp = machine.temperature_celsius;
			MACHINES.find(m => m.id == machine.id).currentPressure = machine.pressure_psi;
			MACHINES.find(m => m.id == machine.id).currentStatus = machine.status;
			
			// Push telemetry payload to the callback function
			onDataCallback(states);
		});
	}, intervalMs);

	// Return a stop function to clear the stream when needed
	return () => {
		clearInterval(timerId);
		console.log("🛑 Machine Data Simulation Stopped.");
	};
}


// ==========================================
// HOW TO USE
// ==========================================

// Define how you want to process the streaming data (e.g., UI update, WebSockets, console log)
const handleIncomingTelemetry = (data) => {
	if (!liveDataSource) {
		liveDataSource = new LiveDataSource("data");
		dash.dashboard.dataSources.add(liveDataSource);
		createWidgets();
	}
	liveDataSource.update(data);
	liveDataSource.refresh();
};

startMachineSimulator(handleIncomingTelemetry);
