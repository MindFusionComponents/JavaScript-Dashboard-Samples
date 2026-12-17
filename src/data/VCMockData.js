class VCMockDataSource extends MindFusion.Dashboards.DataSource {
    constructor(id, options) {
        super(id, options);
        this.mockData = {
            "kpi": {
                "capital_deployed": 38120000,
                "capital_deployed_change": 13.76,
                "win_rate": 0.1011,
                "win_rate_change": -25.32,
                "closed_deals": 9,
                "closed_deals_change": -30.77,
                "avg_days_to_close": 73.89,
                "avg_days_to_close_change": 63.08,
                "pipeline_value": 94500000,
                "pipeline_value_change": -1.75,
                "active_portfolio": 225,
                "active_portfolio_change": -11.07,
                "projected_exits": 48200000,
                "projected_exits_change": 8.71,
                "avg_deal_age": 31.10,
                "avg_deal_age_change": -64.83,
                "capital_deployed_str": "$38.12M",
                "capital_deployed_change_str": "+13.76%",
                "win_rate_str": "10.11%",
                "win_rate_change_str": "-25.32%",
                "closed_deals_str": "9",
                "closed_deals_change_str": "-30.77%",
                "avg_days_to_close_str": "73.89",
                "avg_days_to_close_change_str": "+63.08%",
                "pipeline_value_str": "$94.5M",
                "pipeline_value_change_str": "-1.75%",
                "active_portfolio_str": "225",
                "active_portfolio_change_str": "-11.07%",
                "projected_exits_str": "$48.2M",
                "projected_exits_change_str": "+8.71%",
                "avg_deal_age_str": "31.10",
                "avg_deal_age_change_str": "-64.83%"
            },
            "timeline": {
                "months": [
                    { "month": "Nov 2025", "invested": 12.5, "deals": 2 },
                    { "month": "Jan 2026", "invested": 28.4, "deals": 6 },
                    { "month": "Mar 2026", "invested": 18.2, "deals": 4 },
                    { "month": "May 2026", "invested": 35.0, "deals": 5 },
                    { "month": "Jul 2026", "invested": 22.1, "deals": 3 },
                    { "month": "Sep 2026", "invested": 42.8, "deals": 7 },
                    { "month": "Nov 2026", "invested": 14.5, "deals": 2 }
                ]
            },
            "portfolio": [
                {
                    "company": "NeuralGrid AI",
                    "round": "Series B",
                    "sector": "Enterprise AI",
                    "invested": 8500000,
                    "valuation": 65000000,
                    "moic": 4.2,
                    "partner": "Elena Rostova",
                    "stage": "Growth",
                    "status": "Active",
                    "deployments": { "Nov 2025": 0, "Jan 2026": 3.5, "Mar 2026": 0, "May 2026": 0, "Jul 2026": 0, "Sep 2026": 5.0, "Nov 2026": 0 }
                },
                {
                    "company": "QuantumPay",
                    "round": "Series A",
                    "sector": "Fintech",
                    "invested": 4200000,
                    "valuation": 28000000,
                    "moic": 2.8,
                    "partner": "Marcus Vance",
                    "stage": "Expansion",
                    "status": "Active",
                    "deployments": { "Nov 2025": 1.2, "Jan 2026": 0, "Mar 2026": 3.0, "May 2026": 0, "Jul 2026": 0, "Sep 2026": 0, "Nov 2026": 0 }
                },
                {
                    "company": "BioHelix Labs",
                    "round": "Series A",
                    "sector": "HealthTech",
                    "invested": 3800000,
                    "valuation": 19000000,
                    "moic": 1.9,
                    "partner": "Sarah Jenkins",
                    "stage": "Expansion",
                    "status": "Active",
                    "deployments": { "Nov 2025": 0, "Jan 2026": 1.8, "Mar 2026": 0, "May 2026": 2.0, "Jul 2026": 0, "Sep 2026": 0, "Nov 2026": 0 }
                },
                {
                    "company": "HyperLogix",
                    "round": "Seed",
                    "sector": "SaaS / DevTools",
                    "invested": 1500000,
                    "valuation": 12000000,
                    "moic": 3.1,
                    "partner": "Marcus Vance",
                    "stage": "Early",
                    "status": "Active",
                    "deployments": { "Nov 2025": 0, "Jan 2026": 0, "Mar 2026": 0, "May 2026": 0, "Jul 2026": 1.5, "Sep 2026": 0, "Nov 2026": 0 }
                },
                {
                    "company": "AeroDynamics Cloud",
                    "round": "Series C",
                    "sector": "SpaceTech",
                    "invested": 12000000,
                    "valuation": 110000000,
                    "moic": 5.4,
                    "partner": "Elena Rostova",
                    "stage": "Late",
                    "status": "Active",
                    "deployments": { "Nov 2025": 0, "Jan 2026": 0, "Mar 2026": 0, "May 2026": 4.0, "Jul 2026": 0, "Sep 2026": 8.0, "Nov 2026": 0 }
                },
                {
                    "company": "GreenPulse Power",
                    "round": "Series A",
                    "sector": "CleanTech",
                    "invested": 5000000,
                    "valuation": 22000000,
                    "moic": 1.8,
                    "partner": "Sarah Jenkins",
                    "stage": "Expansion",
                    "status": "Active",
                    "deployments": { "Nov 2025": 0, "Jan 2026": 0, "Mar 2026": 2.5, "May 2026": 0, "Jul 2026": 2.5, "Sep 2026": 0, "Nov 2026": 0 }
                }
            ],
            "schedule": [
                {
                    "subject": "NeuralGrid Series B Board Meeting",
                    "partner": "Elena Rostova",
                    "date": "2026-10-25T10:00:00",
                    "duration": 90,
                    "type": "Board"
                },
                {
                    "subject": "QuantumPay Due Diligence Sync",
                    "partner": "Marcus Vance",
                    "date": "2026-10-25T14:00:00",
                    "duration": 60,
                    "type": "Dillegence"
                },
                {
                    "subject": "Pitch: Autonomous Mobility AI",
                    "partner": "Sarah Jenkins",
                    "date": "2026-10-26T11:30:00",
                    "duration": 45,
                    "type": "Pitch"
                },
                {
                    "subject": "Investment Committee Final Vote",
                    "partner": "All Partners",
                    "date": "2026-10-27T15:00:00",
                    "duration": 120,
                    "type": "Committee"
                }
            ]
        };
        this.data = this.mockData;
    }

    async load() {
        await new Promise(resolve => setTimeout(resolve, 100));
        return this.mockData;
    }
}
