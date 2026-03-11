import { useEffect, useState } from "react";
import { cost_by_environment_url, cost_by_pricing_model_url } from "../urls";
import { getUsageDates } from "../utils/dateFormatter";

export default function usePricingModelCosting(selectedBillMonth, customSelectedDate) {

    const [data, setData] = useState([]);

    useEffect(() => {

        if (!selectedBillMonth) return;

        async function fetchData() {

            const { usage_start_date, usage_end_date } =
                getUsageDates(selectedBillMonth, customSelectedDate);

            const res = await fetch(
                `${cost_by_pricing_model_url}?usage_start_date=${usage_start_date}&usage_end_date=${usage_end_date}`
            );

            const result = await res.json();
            var filter_data = result.data
                .filter(item => item?.cost > 0)
                .map(item => ({
                    name: item.pricing_model,
                    cost: Number(item.cost.toFixed(2))
                }));
            setData(filter_data);
        }

        fetchData();

    }, [selectedBillMonth, customSelectedDate]);

    return data;
}