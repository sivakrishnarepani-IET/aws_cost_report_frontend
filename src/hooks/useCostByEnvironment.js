import { useEffect, useState } from "react";
import { cost_by_environment_url } from "../urls";
import { getUsageDates } from "../utils/dateFormatter";

export default function useCostByEnvironment(selectedBillMonth, customSelectedDate) {

    const [data, setData] = useState([]);

    useEffect(() => {

        if (!selectedBillMonth) return;

        async function fetchData() {

            const { usage_start_date, usage_end_date } =
                getUsageDates(selectedBillMonth, customSelectedDate);

            const res = await fetch(
                `${cost_by_environment_url}?usage_start_date=${usage_start_date}&usage_end_date=${usage_end_date}`
            );

            const result = await res.json();
            setData(result.data);
        }

        fetchData();

    }, [selectedBillMonth, customSelectedDate]);

    return data;
}