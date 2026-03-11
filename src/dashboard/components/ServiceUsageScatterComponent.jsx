import React, { useState, useEffect } from "react";
import { service_usage_url } from "../../urls";
import UsageScatterChart from "../charts/UsageScatterChart";



const ServiceUsageScatter = ({ regionsData }) => {
  const [mainData, setMainData] = useState(null)

  const [selectedRegion, setSelectedRegion] = useState("");
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");

  const [subServices, setSubServices] = useState([]);
  const [subServicesObj, setSubServicesObj] = useState({});
  const [selectedSubService, setSelectedSubService] = useState("");

  const [chartData, setChartData] = useState([]);

  const [isEmpty, setEmpty] = useState(Boolean)

  // region change
  useEffect(() => {
    if (!selectedRegion) return;

    const regionObj = regionsData.find(
      r => r.region_name === selectedRegion
    );

    setServices(regionObj?.services || []);
    setSelectedService("");
    setSubServices([]);
    setSubServicesObj({});
  }, [selectedRegion, regionsData]);

  // fetch service usage
  useEffect(() => {
    if (!selectedRegion || !selectedService) return;

    async function fetchUsage() {
      const res = await fetch(
        `${service_usage_url}?usage_region=${selectedRegion}&service_name=${selectedService}`
      );
      const json = await res.json();

      if (json.data.length == 0) {
        console.log(json.data)
        setChartData([])
        setEmpty(true)
        return
      }
      setMainData(json.data)

      const subserviceKeys = json.data.map(obj => Object.keys(obj)[0]);
      const subservicesObject = json.data.reduce((acc, obj, index) => {
        acc[Object.keys(obj)[0]] = index;
        return acc;
      }, {});

      setSubServicesObj(subservicesObject)
      setSubServices(subserviceKeys);
      setSelectedSubService(subserviceKeys[0]);
      setEmpty(false)

    }

    fetchUsage();
  }, [selectedService]);

  // for selected sub services
  useEffect(() => {
    if (!selectedSubService) return;
    let selectedSubSerIndx = subServicesObj[selectedSubService]

    formatChart(mainData[selectedSubSerIndx][selectedSubService]);
  }, [selectedSubService])

  // convert API data → chart data
  const formatChart = (usageList) => {
    const converted = usageList.map(item => {
      const [h, m] = item.usage_start_time.split(":");

      return {
        time: Number(h) * 60 + Number(m),
        usage: item.usage_quantity
      };
    });

    setChartData(converted);
  };

  // subservice change
  const handleSubServiceChange = (name) => {
    setSelectedSubService(name);
  };

  const formatTime = (value) => {
    const h = Math.floor(value / 60);
    const m = value % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  };
  console.log("isEmpty", isEmpty)

  return (
    <div>

      <h2>Service Usage Dashboard</h2>
      {/* Region */}
      <select
        value={selectedRegion}
        onChange={(e) => setSelectedRegion(e.target.value)}
      >
        <option value="">Select Region</option>
        {regionsData.map(r => (
          <option key={r.region_name} value={r.region_name}>
            {r.region_name}
          </option>
        ))}
      </select>

      {/* Service */}
      <select
        value={selectedService}
        onChange={(e) => setSelectedService(e.target.value)}
      >
        <option value="">Select Service</option>
        {services.map((s, i) => (
          s && <option key={i} value={s}>{s}</option>
        ))}
      </select>

      {/* Subservice */}
      {subServices.length > 0 && (
        <select
          value={selectedSubService}
          onChange={(e) => handleSubServiceChange(e.target.value)}
        >
          {subServices.map((s, i) => (
            <option key={i} value={s}>{s}</option>
          ))}
        </select>
      )}

      {/* <h6 >{isEmpty ? "This Service has don't have records" : ''}</h6> */}

      <h6
        style={{
          visibility: isEmpty ? "visible" : "hidden",
          height: "20px"
        }}
      >
        This Service doesn't have records
      </h6>

      {/* Chart */}
      <div style={{ width: "100%", height: 400, marginTop: 30 }}>
        {/* Chart */}
        <UsageScatterChart
          chartData={chartData}
          formatTime={formatTime}
        />
      </div>

      <br />
    </div>
  );
};

export default ServiceUsageScatter;