import React, { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
} from "recharts";

// from components
import BillMonthSelector from "./components/BillMonthSelector";
import CustomDateSelector from "./components/CustomDateSelector";
import RegionServiceCompare from "./components/RegionServiceCompare";
import ServiceUsageScatter from "./components/ServiceUsageScatter";

// charts
import ReusableLineChart from "./charts/ReusableLineChart";
import ReusableBarChart from "./charts/ReusableBarChart";
import ReusableDonutChart from "./charts/ReusableDonutChart";
import NumberCard from "./charts/NumberCard";  //
import UsageScatterChart from "./charts/UsageScatterChart";

// URLS
import { commitment_utilization_url, cost_by_account_url, cost_by_environment_url, cost_by_pricing_model_url, cost_by_service_url, coverage_summary_url, daily_uage_report_url, number_cards_url } from "../urls";

//utils
import { formatDateForBackend } from "../utils/dateFormatter";
import StatsCardComponent from "./components/StatsCardComponent";


const boxStyle = {
    background: "#fff",
    border: "2px solid #000",
    padding: "15px",
    borderRadius: "4px",
};

// const formatDateForBackend = (value) => {
//     return new Date(value).toISOString()
// }

function convertTimeToMinutes(timeStr) {
    const [h, m] = timeStr.split(":");
    return Number(h) * 60 + Number(m);
}


export default function Dashboard() {
    const [selectedBillMonth, setSelectedBillMonth] = useState(null);
    const [customSelectedDate, setCustomSelectedDate] = useState({
        usage_start_date: "",
        usage_end_date: ""
    });
    const [dailyUsage, setDailyUsage] = useState([])
    const [costByServiceData, setCostByServiceData] = useState([])
    const [costByAccountData, setCostByAccountData] = useState([])
    const [costByEnvironmentData, setCostByEnvironmentData] = useState([])
    const [pricingModelCostData, SetPricingModelCostData] = useState([])
    const [coverageSummaryData, setCoverageSummaryData] = useState([])
    const [usedCommitmentData, setUsedCommitmentData] = useState([])
    const [numbersCardsData, setNumbersCardData] = useState({
        "total_bill_amount": 0,
        "number_of_users": 0,
        "number_of_regions": 0
    })
    const [regionsData, setRegionsData] = useState([]);

    if (selectedBillMonth) {
        var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
        var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

    }


    useEffect(() => {
        async function fetchNumbersCardsData(customSelectedDate) {
            if (!selectedBillMonth) return;
            // var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
            // var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

            const res = await fetch(
                `${number_cards_url}?usage_start_date=${formatDateForBackend(usagee_start_date)}&usage_end_date=${formatDateForBackend(usagee_end_date)}`
            );
            const data = await res.json();
            setNumbersCardData(data.data)
        }
        fetchNumbersCardsData(customSelectedDate)
    }, [selectedBillMonth])

    useEffect(() => {
        async function fetchUtilityReportData(customSelectedDate) {
            if (!selectedBillMonth) return;
            var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
            var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

            const res = await fetch(
                `${commitment_utilization_url}?usage_start_date=${formatDateForBackend(usagee_start_date)}&usage_end_date=${formatDateForBackend(usagee_end_date)}`
            );

            const data = await res.json();
            const used_commitment_percent = data.data['used_commitment_percent'].toFixed(2)
            var filter_data = [
                { "name": "UnUsed Commitment(%)", "value": (100 - used_commitment_percent) },
                { "name": "Used Commitment(%)", "value": used_commitment_percent * 1 }
            ]
            setUsedCommitmentData(filter_data);
            console.log('coverageSummeryCosting:', filter_data)
        }

        fetchUtilityReportData(customSelectedDate);
    }, [selectedBillMonth, customSelectedDate]);


    useEffect(() => {
        async function fetchCoverageSummaryData(customSelectedDate) {
            if (!selectedBillMonth) return;
            var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
            var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

            const res = await fetch(
                `${coverage_summary_url}?usage_start_date=${formatDateForBackend(usagee_start_date)}&usage_end_date=${formatDateForBackend(usagee_end_date)}`
            );

            const data = await res.json();
            const covered_percentage = data.data['coverage_percent'].toFixed(2)
            var filter_data = [
                { "name": "On-Demand Usage (%)", "value": (100 - covered_percentage) },
                { "name": "Discount/Commited usage (%)", "value": covered_percentage * 1 }
            ]
            setCoverageSummaryData(filter_data);
            console.log('coverageSummeryCosting:', filter_data)
        }

        fetchCoverageSummaryData(customSelectedDate);
    }, [selectedBillMonth, customSelectedDate]);

    useEffect(() => {
        async function fetchPricingModelCostData(customSelectedDate) {
            if (!selectedBillMonth) return;
            var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
            var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

            const res = await fetch(
                `${cost_by_pricing_model_url}?usage_start_date=${formatDateForBackend(usagee_start_date)}&usage_end_date=${formatDateForBackend(usagee_end_date)}`
            );

            const data = await res.json();
            var filter_data = data.data
                .filter(item => item?.cost > 0)
                .map(item => ({
                    name: item.pricing_model,
                    cost: Number(item.cost.toFixed(2))
                }));
            SetPricingModelCostData(filter_data);
        }

        fetchPricingModelCostData(customSelectedDate);
    }, [selectedBillMonth, customSelectedDate]);

    useEffect(() => {
        async function fetchCostByEnvData(customSelectedDate) {
            if (!selectedBillMonth) return;
            var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
            var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

            const res = await fetch(
                `${cost_by_environment_url}?usage_start_date=${formatDateForBackend(usagee_start_date)}&usage_end_date=${formatDateForBackend(usagee_end_date)}`
            );

            const data = await res.json();
            setCostByEnvironmentData(data.data);
        }

        fetchCostByEnvData(customSelectedDate);
    }, [selectedBillMonth, customSelectedDate]);

    useEffect(() => {
        async function fetchCostByAccountData(customSelectedDate) {
            if (!selectedBillMonth) return;
            var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
            var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

            const res = await fetch(
                `${cost_by_account_url}?usage_start_date=${formatDateForBackend(usagee_start_date)}&usage_end_date=${formatDateForBackend(usagee_end_date)}`
            );

            const data = await res.json();
            setCostByAccountData(data.data);
        }

        fetchCostByAccountData(customSelectedDate);
    }, [selectedBillMonth, customSelectedDate]);

    useEffect(() => {
        async function fetchDailyUsageData(customSelectedDate) {
            if (!selectedBillMonth) return;
            var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
            var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

            const res = await fetch(
                `${daily_uage_report_url}?usage_start_date=${formatDateForBackend(usagee_start_date)}&usage_end_date=${formatDateForBackend(usagee_end_date)}`
            );

            const data = await res.json();
            setDailyUsage(data.data);
        }

        fetchDailyUsageData(customSelectedDate);
    }, [selectedBillMonth, customSelectedDate]);

    useEffect(() => {
        async function fetchCostByServiceData(customSelectedDate) {
            if (!selectedBillMonth) return;
            var usagee_start_date = customSelectedDate['usage_start_date'] ? customSelectedDate['usage_start_date'] : selectedBillMonth['bill_start_date']
            var usagee_end_date = customSelectedDate['usage_end_date'] ? customSelectedDate['usage_end_date'] : selectedBillMonth['bill_end_date']

            const res = await fetch(
                `${cost_by_service_url}?usage_start_date=${formatDateForBackend(usagee_start_date)}&usage_end_date=${formatDateForBackend(usagee_end_date)}`
            );

            const data = await res.json();
            setCostByServiceData(data.data);
        }

        fetchCostByServiceData(customSelectedDate);
    }, [selectedBillMonth, customSelectedDate]);

    return (
        <div style={{ fontFamily: "Arial" }}>
            <h2 style={{ textAlign: "center" }}>DASHBOARD</h2>

            {/* Top Filters 888 */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
                <BillMonthSelector
                    selectedMonth={selectedBillMonth}
                    setSelectedMonth={setSelectedBillMonth}
                />
            </div>

            {/* Stat Cards */}
            <StatsCardComponent 
                selectedBillMonth={selectedBillMonth}
                customSelectedDate={customSelectedDate}
                usagee_start_date={usagee_start_date}
                usagee_end_date={usagee_start_date}
            />
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5,1fr)",
                    gap: 100,
                    marginBottom: 30,
                }}
            >
                <NumberCard
                    value={numbersCardsData.number_of_users}
                    label={'Number Of Users'}
                />
                <NumberCard
                    value={numbersCardsData.number_of_regions}
                    label={'Number of Regions'}
                />
                <NumberCard
                    value={numbersCardsData.total_bill_amount}
                    label={'Total Bill Amount [$]'}
                />
                <NumberCard
                    value={4274}
                    label={'Active Users'}
                />

            </div>

            {/* Main Graph Container */}
            <div
                style={{
                    // border: "3px solid black",
                    padding: 20,
                }}
            >
                <div style={{ textAlign: "right", marginBottom: 10 }}>
                    <CustomDateSelector
                        selectedBillMonth={selectedBillMonth}
                        customSelectedDate={customSelectedDate}
                        setCustomSelectedDate={setCustomSelectedDate}
                    />
                </div>

                {/* Row 1 */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4,1fr)",
                        gap: 10,
                        marginBottom: 20,
                    }}
                >
                    <div style={boxStyle}>
                        <h4>Daily Cost Report</h4>
                        <ResponsiveContainer width="100%" height={150}>
                            <ReusableLineChart
                                data={dailyUsage.map((item) => ({
                                    ...item,
                                    used_date: new Date(item.starting_date).toLocaleDateString()
                                }))}
                                xKey="used_date"
                                yKey="total_cost"
                            />

                        </ResponsiveContainer>
                    </div>

                    <div style={boxStyle}>
                        <h4>Cost By Service</h4>
                        <ReusableBarChart
                            data={costByServiceData}
                            xKey="product_name"
                            yKey="cost"
                        />
                    </div>

                    <div style={boxStyle}>
                        <h4>Cost By Account</h4>
                        <ReusableBarChart
                            data={costByAccountData}
                            xKey='account_id'
                            yKey='cost'
                        />
                    </div>

                    <div style={boxStyle}>
                        <h4>Cost By Environment</h4>
                        <ReusableBarChart
                            data={costByEnvironmentData}
                            xKey='environment'
                            yKey='cost'
                        />

                    </div>
                </div>

                {/* Row 2 */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4,1fr)",
                        gap: 20,
                    }}
                >
                    <div style={boxStyle}>
                        <h4>Pricing Model Costing</h4>
                        <ReusableDonutChart
                            data={pricingModelCostData}
                            dataKey="cost"
                        />

                    </div>

                    <div style={boxStyle}>
                        <h4>Coverage Summery Report</h4>
                        <ReusableDonutChart
                            data={coverageSummaryData}
                            dataKey='value'
                        />
                        {/* <ul>
                            <li>Hosting</li>
                            <li>Cloud Storage</li>
                            <li>Database</li>
                        </ul> */}
                    </div>

                    <div style={boxStyle}>
                        <h4>Commitement Utility Report</h4>
                        <ReusableDonutChart
                            data={usedCommitmentData}
                            dataKey='value'
                        />

                    </div>

                    <div style={boxStyle}>
                        {/* <h4>Any Graph</h4> */}

                    </div>
                </div>
            </div>
            <ServiceUsageScatter
                regionsData={regionsData}
            />
            <RegionServiceCompare
                regionsData={regionsData}
                setRegionsData={setRegionsData}
            />
        </div>
    );
}