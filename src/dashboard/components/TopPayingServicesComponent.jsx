import useTopTen from "../../hooks/useTopTen";

function TopTenPayingServicesList({ title, selectedBillMonth, customSelectedDate }) {
  const topTenData = useTopTen(selectedBillMonth, customSelectedDate)
  
  if (!topTenData || !topTenData.top_ten_paying_services) {
    return <>loading...</>
  }

  return (
    <div className="top-list">
      <h3>{title}</h3>

      <ul>
        {topTenData.top_ten_paying_services.map((item, index) => (
          <li key={index}>
            <small>
            {item.service_name} - ${item.cost.toFixed(2)}
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TopTenPayingServicesList;
