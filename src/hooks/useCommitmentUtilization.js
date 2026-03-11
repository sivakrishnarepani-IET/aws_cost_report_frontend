// useCommitmentUtilityReport
import { useEffect, useState } from "react";
import { commitment_utilization_url} from "../urls";
import { getUsageDates } from "../utils/dateFormatter";

export default function useCommitmentUtilityReport(selectedBillMonth, customSelectedDate) {

    const [data, setData] = useState([]);

    useEffect(() => {

        if (!selectedBillMonth) return;

        async function fetchData() {

            const { usage_start_date, usage_end_date } =
                getUsageDates(selectedBillMonth, customSelectedDate);

            const res = await fetch(
                `${commitment_utilization_url}?usage_start_date=${usage_start_date}&usage_end_date=${usage_end_date}`
            );

            const result = await res.json();
            const used_commitment_percent = result.data['used_commitment_percent'].toFixed(2)
            var filter_data = [
                { "name": "UnUsed Commitment(%)", "value": (100 - used_commitment_percent) },
                { "name": "Used Commitment(%)", "value": used_commitment_percent * 1 }
            ]
            setData(filter_data);
        }

        fetchData();

    }, [selectedBillMonth, customSelectedDate]);

    return data;
}