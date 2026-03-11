import React from "react";

const CustomDateSelector = ({
  selectedBillMonth,
  customSelectedDate,
  setCustomSelectedDate
}) => {

  const formatForInput = (dateStr) => {
    const d = new Date(dateStr);
    const pad = (n) => String(n).padStart(2, "0");

    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const formatForAPI = (dateStr) => {
    const d = new Date(dateStr);
    return d.toISOString();
  };

  const minDate = formatForInput(selectedBillMonth?.bill_start_date);
  const maxDate = formatForInput(selectedBillMonth?.bill_end_date);

  const handleChange = (field, value) => {
    setCustomSelectedDate((prev) => ({
      ...prev,
      [field]: formatForAPI(value)
    }));
  };

  const clearCustomSelectedDates=()=>{
    setCustomSelectedDate(
        {
            usage_start_date: "",
        usage_end_date: ""
        }
    )
  }

  return (
    <div>
      <div>
        <label>Start Date & Time</label>
        <input
          type="datetime-local"
          value={customSelectedDate?.usage_start_date ? formatForInput(customSelectedDate.usage_start_date) : ""}
          min={minDate}
          max={maxDate}
          onChange={(e) => handleChange("usage_start_date", e.target.value)}
        />
      
        <label>End Date & Time</label>
        <input
          type="datetime-local"
          value={customSelectedDate?.usage_end_date ? formatForInput(customSelectedDate.usage_end_date) : ""}
          min={minDate}
          max={maxDate}
          onChange={(e) => handleChange("usage_end_date", e.target.value)}
        />
        <button onClick={clearCustomSelectedDates}>reset</button>
      </div>
    </div>
  );
};

export default CustomDateSelector;