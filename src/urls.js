const BASE_URL='http://127.0.0.1:8000'

const all_bill_period_url = `${BASE_URL}/get_unique_bill_periods`

const daily_uage_report_url = `${BASE_URL}/daily-report`
// /daily-report?usage_start_date=09-12-2025&usage_end_date=20-12-2025

const cost_by_service_url = `${BASE_URL}/cost_by_service`

const cost_by_account_url = `${BASE_URL}/cost_by_account`

const cost_by_environment_url = `${BASE_URL}/cost_by_environment`

const cost_by_pricing_model_url = `${BASE_URL}/cost_by_pricing_model`

const coverage_summary_url = `${BASE_URL}/coverage_summary`

const commitment_utilization_url = `${BASE_URL}/commitment_utilization`

const get_list_of_all_regions_url = `${BASE_URL}/all_regions`

const get_list_of_all_users_url = `${BASE_URL}/all_users`

const region_service_cost_url = `${BASE_URL}/region_service_cost`

const number_cards_url = `${BASE_URL}/number_cards`

const region_services_url = `${BASE_URL}/region_services`

const service_region_cost_url = `${BASE_URL}/service_region_cost`

const service_usage_url = `${BASE_URL}/service_usage`

const get_top_ten_url = `${BASE_URL}/get_top_ten`

export {
    daily_uage_report_url,
    all_bill_period_url,
    cost_by_service_url,
    cost_by_account_url,
    cost_by_environment_url,
    cost_by_pricing_model_url,
    coverage_summary_url,
    commitment_utilization_url,
    get_list_of_all_regions_url,
    get_list_of_all_users_url,
    region_service_cost_url,
    number_cards_url,
    region_services_url,
    service_region_cost_url,
    service_usage_url,
    get_top_ten_url
}