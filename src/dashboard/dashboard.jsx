import React, { useEffect, useState } from "react";

// imports from components
import BillMonthSelector from "./components/BillMonthSelectorComponent";
import CustomDateSelector from "./components/CustomDateSelectorComponent";
import RegionServiceCompare from "./components/RegionServiceCompareComponent";
import ServiceUsageScatter from "./components/ServiceUsageScatterComponent";
import StatsCardComponent from "./components/StatsCardComponent";
import DailyCostReport from "./components/DailyCostReportComponent";
import CostByService from "./components/CostByServiceComponent";
import CostByAccount from "./components/CostByAccountComponent";
import CostByEnvironment from "./components/CostByEnvironmentComponent";
import PricingModelCosting from "./components/PricingModelCostingComponent";
import CoverageSummeryReport from "./components/CoverageSummeryReportComponent";
import CommitmentUtilityReport from "./components/CommitementUtilityReportComponent";
import TopTenPayingServicesList from "./components/TopPayingServicesComponent";


const boxStyle = {
    background: "#fff",
    border: "2px solid #000",
    padding: "15px",
    borderRadius: "4px",
};


export default function Dashboard() {
    const [selectedBillMonth, setSelectedBillMonth] = useState(null);
    const [customSelectedDate, setCustomSelectedDate] = useState({
        usage_start_date: "",
        usage_end_date: ""
    });

    const [regionsData, setRegionsData] = useState([]);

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
            />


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
                        <DailyCostReport
                            selectedBillMonth={selectedBillMonth}
                            customSelectedDate={customSelectedDate}
                        />
                    </div>

                    <div style={boxStyle}>
                        <CostByService
                            selectedBillMonth={selectedBillMonth}
                            customSelectedDate={customSelectedDate}
                        />
                    </div>

                    <div style={boxStyle}>
                        <CostByAccount
                            selectedBillMonth={selectedBillMonth}
                            customSelectedDate={customSelectedDate}
                        />
                    </div>

                    <div style={boxStyle}>
                        <CostByEnvironment
                            selectedBillMonth={selectedBillMonth}
                            customSelectedDate={customSelectedDate}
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
                        <PricingModelCosting
                            selectedBillMonth={selectedBillMonth}
                            customSelectedDate={customSelectedDate}
                        />

                    </div>

                    <div style={boxStyle}>

                        <CoverageSummeryReport
                            selectedBillMonth={selectedBillMonth}
                            customSelectedDate={customSelectedDate}
                        />
                    </div>

                    <div style={boxStyle}>
                        <CommitmentUtilityReport
                            selectedBillMonth={selectedBillMonth}
                            customSelectedDate={customSelectedDate}
                        />

                    </div>

                    <div style={boxStyle}>
                        {/* <h4>Any Graph</h4> */}
                        <TopTenPayingServicesList
                            title='Top 10 Paying services'
                            selectedBillMonth={selectedBillMonth}
                            customSelectedDate={customSelectedDate}
                        />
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