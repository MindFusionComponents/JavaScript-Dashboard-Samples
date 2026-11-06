 class MockDataSource extends MindFusion.Dashboards.DataSource {
	constructor(id, options) {
		super(id, options);
		this.mockData = {
			"sales": {
				"revenue": 2450000,
				"growth": 0.185,
				"margin": 0.284,
				"projects": 24,
				"region": "North America"
			},
			"server": {
				"status": "Online",
				"status_label": "Server Status:",
				"status_text": "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old."
			},
			"branding": {
				"logo_url": "images/dataflow_logo.png"
			},
			"kpi":
			{
				"header": "YoY Change",
				"value": 0.12,
				"change": - 0.41
			},
			"data":
			{
				"min": 0,
				"max": 100,
				"value": 35,
				"target": 50
			}
		};
	}

	async load() {
		// Simulate network delay
		await new Promise(resolve => setTimeout(resolve, 200));
		return this.mockData;
	}
}
