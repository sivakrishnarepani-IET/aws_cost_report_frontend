import { useEffect, useState } from "react";
import { daily_uage_report_url } from "../urls";
import { getUsageDates } from "../utils/dateFormatter";

export default function useDailyUsage(selectedBillMonth, customSelectedDate) {

    const [dailyUsage, setDailyUsage] = useState([]);

    useEffect(() => {

        if (!selectedBillMonth) return;

        async function fetchData() {

            const { usage_start_date, usage_end_date } =
                getUsageDates(selectedBillMonth, customSelectedDate);

            const res = await fetch(
                `${daily_uage_report_url}?usage_start_date=${usage_start_date}&usage_end_date=${usage_end_date}`
            );

            const data = await res.json();
            setDailyUsage(data.data);
        }

        fetchData();

    }, [selectedBillMonth, customSelectedDate]);

    return dailyUsage;
}