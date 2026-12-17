var db = MindFusion.Dashboards;

class CustomDataSource extends db.DataSource {
        constructor(id, options) {
                super(id, options);
                this.data = {
                        "category": "Products",
                        "labels": ["Charting", "Dashboards", "DataViews", "Diagramming", "Mapping", "Scheduling"],
                        "images": [
                                "https://mindfusion.dev/product_images/javascript/library/chart/cross_hair.jpeg",
                                "https://mindfusion.dev/product_images/javascript/library/diagram/interactive-javascript-org-chart.png",
                                "https://mindfusion.dev/product_images/javascript/library/scheduler/appointment_timetable.png",
                                "https://mindfusion.dev/images/new%20design/mindfusion-logo.png",
                        ],
                        "sales": {
                                "revenue": 128450.00,
                                "product": "MindFusion JavaScript Pack"
                        },
                        "map": {
                                "location": "40.7128, -74.0060",
                                "urlTemplate": "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                        },
                        "gauge": {
                                "vertical": 72,
                                "horizontal": 65,
                                "circle": 80,
                                "semicircle": 55,
                                "min": 0,
                                "max": 100
                        },
                        "chart": {
                                "funnel": [
                                        { "label": "Impressions", "value": 5000 },
                                        { "label": "Clicks",      "value": 3200 },
                                        { "label": "Signups",     "value": 1800 },
                                        { "label": "Trials",      "value": 900 },
                                        { "label": "Purchased",   "value": 450 }
                                ],
                                "data": [
                                        {
                                                "label": "Charting",
                                                "dept": ".NET",
                                                "price": 14,
                                                "value": 78,
                                                "number": 55,
                                                "index": 0,
                                                "open": 52.0,
                                                "close": 64.0,
                                                "low": 48.0,
                                                "high": 68.0
                                        },
                                        {
                                                "label": "Diagram",
                                                "dept": "JavaScript",
                                                "price": 22,
                                                "value": 92,
                                                "number": 80,
                                                "index": 1,
                                                "open": 64.0,
                                                "close": 60.0,
                                                "low": 58.0,
                                                "high": 74.0
                                        },
                                        {
                                                "label": "Schedule",
                                                "dept": "React",
                                                "price": 18,
                                                "value": 65,
                                                "number": 68,
                                                "index": 2,
                                                "open": 60.0,
                                                "close": 75.0,
                                                "low": 56.0,
                                                "high": 78.0
                                        },
                                        {
                                                "label": "Dashboard",
                                                "dept": "TypeScript",
                                                "price": 25,
                                                "value": 85,
                                                "number": 72,
                                                "index": 3,
                                                "open": 75.0,
                                                "close": 70.0,
                                                "low": 68.0,
                                                "high": 82.0
                                        },
                                        {
                                                "label": "Mapping",
                                                "dept": "Angular",
                                                "price": 16,
                                                "value": 48,
                                                "number": 62,
                                                "index": 4,
                                                "open": 70.0,
                                                "close": 84.0,
                                                "low": 66.0,
                                                "high": 88.0
                                        }
                                ]
                        }
                };
        }

        async load() {
                return this.data;
        }
}
