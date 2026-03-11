import useNumberCards from "../../hooks/useNumberCards";
import NumberCard from "../charts/NumberCard";


const StatsCardComponent = ({ selectedBillMonth }) => {

    const numbersCardsData = useNumberCards(selectedBillMonth)

    console.log("numbersCardsData=", selectedBillMonth)

    if (!numbersCardsData) {
        return (
            <>Loading...</>
        )
    }

    return (
        <>
            <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "30px",
    justifyContent: "space-between",
  }}
>
  {Object.keys(numbersCardsData).map((item) => {
    return (
      <NumberCard
        key={item}
        value={numbersCardsData[item]}
        label={item}
      />
    );
  })}
</div>
        </>
    )
}

export default StatsCardComponent;