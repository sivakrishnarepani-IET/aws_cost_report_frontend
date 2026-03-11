export const formatDateForBackend = (value) => {
    return new Date(value).toISOString();
};

export const getUsageDates = (selectedBillMonth, customSelectedDate) => {

    const usage_start_date = customSelectedDate?.usage_start_date
        ? customSelectedDate.usage_start_date
        : selectedBillMonth.bill_start_date;

    const usage_end_date = customSelectedDate?.usage_end_date
        ? customSelectedDate.usage_end_date
        : selectedBillMonth.bill_end_date;

    return {
        usage_start_date: formatDateForBackend(usage_start_date),
        usage_end_date: formatDateForBackend(usage_end_date)
    };
};