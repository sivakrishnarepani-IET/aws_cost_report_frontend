import { useEffect, useState } from "react";
import './BillMonthSelector.css'
import { all_bill_period_url } from "../../urls";

function BillMonthSelector({ selectedMonth, setSelectedMonth }) {
    const [billPeriods, setBillPeriods] = useState([]);

    console.log("billPeriods 01-> ",billPeriods)
    
    useEffect(() => {
        fetchBillPeriods();
    }, []);

    const fetchBillPeriods = async () => {
        try {
            const res = await fetch(all_bill_period_url);
            const data = await res.json();

            if (data.success === 1) {
                setBillPeriods(data.data);

                if (data.data.length > 0) {
                    setSelectedMonth(data.data[0]); // default first
                }
            }
        } catch (err) {
            console.error("Error fetching bill periods", err);
        }
    };

    const formatMonth = (startDate) => {
        const date = new Date(startDate);
        return date.toLocaleString("default", {
            month: "short",
            year: "numeric",
        });
    };

    return (
        <select
            className="bill-month-select"
            onChange={(e) => {
                const index = e.target.value;
                setSelectedMonth(billPeriods[index]);
            }}
        >
            {billPeriods.map((period, index) => (
                <option key={index} value={index}>
                    {formatMonth(period.bill_start_date)}
                </option>
            ))}
        </select>
    );
}

export default BillMonthSelector;