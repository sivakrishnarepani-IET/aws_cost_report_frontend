import useCostByAccount from "../../hooks/useCostByAccount";
import ReusableBarChart from "../charts/ReusableBarChart";



const CostByAccount = ({ selectedBillMonth, customSelectedDate }) => {

    const costByAccountData = useCostByAccount(selectedBillMonth, customSelectedDate)

    if (!costByAccountData) {
        return <>Loading ...</>
    }

    return (

        <>
            <h4>Cost By Account</h4>
            <ReusableBarChart
                data={costByAccountData}
                xKey='account_id'
                yKey='cost'
            />

        </>
    )
}

export default CostByAccount;