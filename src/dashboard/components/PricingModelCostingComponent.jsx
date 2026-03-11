import usePricingModelCosting from "../../hooks/usePricingModelCost";
import ReusableDonutChart from "../charts/ReusableDonutChart";


const PricingModelCosting = ({ selectedBillMonth, customSelectedDate }) => {

    const pricingModelCostData = usePricingModelCosting(selectedBillMonth, customSelectedDate)

    if (!pricingModelCostData) {
        return <>Loading ...</>
    }

    return (

        <>
            <h4>Pricing Model Costing</h4>
            <ReusableDonutChart
                data={pricingModelCostData}
                dataKey="cost"
            />

        </>
    )
}

export default PricingModelCosting;