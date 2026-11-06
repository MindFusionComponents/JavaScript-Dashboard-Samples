class ChartDataSource extends MindFusion.Dashboards.DataSource {
	constructor(id, options) {
		super(id, options);
		this.data = {
			"chart": {
				"data": [
					{
						"label": "Bentley",
						"dept": "Computers",
						"price": 16,
						"value": 96,
						"number": 12,
						"index": 1,
						"open": 16.36,
						"close": 16.46,
						"high": 16.52,
						"low": 16.34,

					},
					{
						"label": "Smart",
						"dept": "Industrial",
						"price": 45,
						"value": 75,
						"number": 40,
						"index": 2,
						"open": 16.44,
						"close": 16.38,
						"high": 16.47,
						"low": 16.23,
					},
					{
						"label": "Audi",
						"dept": "Garden",
						"price": 118,
						"value": 55,
						"number": 60,
						"index": 3,
						"open": 15.99,
						"close": 15.94,
						"high": 16.07,
						"low": 15.80,
					},
					{
						"label": "Porsche",
						"dept": "Baby",
						"product": "JSON Chart",
						"price": 180,
						"value": 35,
						"number": 80,
						"index": 4,
						"open": 15.93,
						"close": 15.97,
						"high": 16.03,
						"low": 15.89,

					},
					{
						"label": "Dodge",
						"dept": "Health",
						"price": 188,
						"value": 15,
						"number": 96,
						"index": 5,
						"open": 15.97,
						"close": 16.40,
						"high": 16.43,
						"low": 15.94,

					}]
			}
		};
	}

	async load() {
		// Simulate network delay
		await new Promise(resolve => setTimeout(resolve, 200));
		return this.data;
	}
}
