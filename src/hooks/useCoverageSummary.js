import { useEffect, useState } from "react";
import { coverage_summary_url } from "../urls";
import { getUsageDates } from "../utils/dateFormatter";

export default function useCoverageSummeryReport(selectedBillMonth, customSelectedDate) {

    const [data, setData] = useState([]);

    useEffect(() => {

        if (!selectedBillMonth) return;

        async function fetchData() {

            const { usage_start_date, usage_end_date } =
                getUsageDates(selectedBillMonth, customSelectedDate);

            const res = await fetch(
                `${coverage_summary_url}?usage_start_date=${usage_start_date}&usage_end_date=${usage_end_date}`
            );

            const result = await res.json();
            const covered_percentage = result.data['coverage_percent'].toFixed(2)
            var filter_data = [
                { "name": "On-Demand Usage (%)", "value": (100 - covered_percentage) },
                { "name": "Discount/Commited usage (%)", "value": covered_percentage * 1 }
            ]
            setData(filter_data);
        }

        fetchData();

    }, [selectedBillMonth, customSelectedDate]);

    return data;
}