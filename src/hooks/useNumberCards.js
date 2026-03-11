import { useEffect, useState } from "react";
import { number_cards_url } from "../urls";
import { formatDateForBackend, getUsageDates } from "../utils/dateFormatter";

export default function useNumberCards(selectedBillMonth) {

    const [numbersCardsData, setNumbersCardData] = useState(null);

    useEffect(() => {

        if (!selectedBillMonth) return;

        async function fetchData() {
            console.log('useNumbers card is called')

            const res = await fetch(
                `${number_cards_url}?usage_start_date=${formatDateForBackend(selectedBillMonth['bill_start_date'])}&usage_end_date=${formatDateForBackend(selectedBillMonth['bill_end_date'])}`
            );

            const data = await res.json();
            setNumbersCardData(data.data);
        }

        fetchData();

    }, [selectedBillMonth]);

    console.log('useNumbers card is called2')

    return numbersCardsData;
}