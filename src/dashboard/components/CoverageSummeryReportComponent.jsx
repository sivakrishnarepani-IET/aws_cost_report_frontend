import useCoverageSummeryReport from "../../hooks/useCoverageSummary";
import ReusableDonutChart from "../charts/ReusableDonutChart";


const CoverageSummeryReport = ({ selectedBillMonth, customSelectedDate }) => {

    const coverageSummaryData = useCoverageSummeryReport(selectedBillMonth, customSelectedDate)

    if (!coverageSummaryData) {
        return <>Loading ...</>
    }

    return (

        <>
            <h4>Coverage Summery Report</h4>
            <ReusableDonutChart
                data={coverageSummaryData}
                dataKey='value'
            />

        </>
    )
}

export default CoverageSummeryReport;