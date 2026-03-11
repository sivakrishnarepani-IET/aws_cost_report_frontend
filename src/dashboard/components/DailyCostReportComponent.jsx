import { ResponsiveContainer } from "recharts";
import useDailyUsage from "../../hooks/useDailyUsage";
import ReusableLineChart from "../charts/ReusableLineChart";



const DailyCostReport = ({ selectedBillMonth, customSelectedDate }) => {

    const dailyUsageCostData = useDailyUsage(selectedBillMonth, customSelectedDate)

    if (!dailyUsageCostData){
        return <>Loading ...</>
    }

    return (

        <>
            <h4>Daily Cost Report</h4>
            <ResponsiveContainer width="100%" height={150}>
                <ReusableLineChart
                    data={dailyUsageCostData.map((item) => ({
                        ...item,
                        used_date: new Date(item.starting_date).toLocaleDateString()
                    }))}
                    xKey="used_date"
                    yKey="total_cost"
                />
            </ResponsiveContainer>

        </>
    )
}

export default DailyCostReport;