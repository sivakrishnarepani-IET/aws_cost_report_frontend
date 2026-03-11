import useCostByService from "../../hooks/useCostByService";
import ReusableBarChart from "../charts/ReusableBarChart";

const CostByService = ({ selectedBillMonth, customSelectedDate }) => {

    const costByServiceData = useCostByService(selectedBillMonth, customSelectedDate)
    console.log("costByServiceData = ",costByServiceData)

    if (!costByServiceData){
        return <>loading...</>
    }

    return (
        <>
            <h4>Cost By Service</h4>
            <ReusableBarChart
                data={costByServiceData}
                xKey="product_name"
                yKey="cost"
            />
        </>
    )
}


export default CostByService;