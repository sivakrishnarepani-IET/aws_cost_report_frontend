import React, { useEffect, useState } from "react";
import { region_services_url, service_region_cost_url } from "../../urls";
import HorizontalBarChart from "../charts/HorizontalBarChart";

const RegionServiceCompare = ({regionsData,setRegionsData}) => {
    
    const [regions, setRegions] = useState([]);
    const [services, setServices] = useState([]);

    const [selectedRegion, setSelectedRegion] = useState("");
    const [selectedService, setSelectedService] = useState("");

    const [costData, setCostData] = useState([]);

    useEffect(() => {
        fetchRegions();
    }, []);

    const fetchRegions = async () => {
        const res = await fetch(`${region_services_url}`)
        const temp_data = await res.json();
        const data = temp_data.data
        setRegionsData(data);
        setRegions(data.map((r) => r.region_name));
    };

    const handleRegionChange = (region) => {
        setSelectedRegion(region);

        const regionObj = regionsData.find(
            (r) => r.region_name === region
        );

        if (regionObj) {
            setServices(regionObj.services.filter((s) => s));
        }
    };

    const fetchCostComparison = async () => {
        const res = await fetch(`${service_region_cost_url}?service=${selectedService}`);
        const json = await res.json();
        console.log(json, json.data)
        setCostData(json.data);
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Region Service Cost Comparison</h2>

            {/* Region Dropdown */}
            <div style={{ marginBottom: "10px" }}>
                <label>Region: </label>
                <select
                    value={selectedRegion}
                    onChange={(e) => handleRegionChange(e.target.value)}
                >
                    <option value="">Select Region</option>
                    {regions.map((r) => (
                        <option key={r}>{r}</option>
                    ))}
                </select>
            {/* </div> */}

            {/* Service Dropdown */}
                <label>Service: </label>
                <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                >
                    <option value="">Select Service</option>
                    {services.map((s) => (
                        <option key={s}>{s}</option>
                    ))}
                </select>
            {/* </div> */}

            <button onClick={fetchCostComparison}>
                Compare Across Regions
            </button>

            </div>

            {/* Result Table */}
            <HorizontalBarChart
                data={costData}
                xKey="cost"
                yKey="region"
                // title={`Cost Comparison for ${selectedService}`}
                title=""
            />
        </div>
    );
};

export default RegionServiceCompare;