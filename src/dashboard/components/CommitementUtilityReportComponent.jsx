import useCommitmentUtilityReport from "../../hooks/useCommitmentUtilization";
import ReusableDonutChart from "../charts/ReusableDonutChart";


const CommitmentUtilityReport = ({ selectedBillMonth, customSelectedDate }) => {

    const usedCommitmentData = useCommitmentUtilityReport(selectedBillMonth, customSelectedDate)

    if (!usedCommitmentData) {
        return <>Loading ...</>
    }

    return (

        <>
            <h4>Commitement Utility Report</h4>
            <ReusableDonutChart
                data={usedCommitmentData}
                dataKey='value'
            />

        </>
    )
}

export default CommitmentUtilityReport;