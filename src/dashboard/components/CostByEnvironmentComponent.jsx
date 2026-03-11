import useCostByEnvironment from "../../hooks/useCostByEnvironment";
import ReusableBarChart from "../charts/ReusableBarChart";


const CostByEnvironment = ({ selectedBillMonth, customSelectedDate }) => {

    const costByEnvironmentData = useCostByEnvironment(selectedBillMonth, customSelectedDate)

    if (!costByEnvironmentData) {
        return <>Loading ...</>
    }

    return (

        <>
            <h4>Cost By Environment</h4>
            <ReusableBarChart
                data={costByEnvironmentData}
                xKey='environment'
                yKey='cost'
            />

        </>
    )
}

export default CostByEnvironment;