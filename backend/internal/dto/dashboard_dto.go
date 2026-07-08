package dto

type DashboardStatsResponse struct {
	TotalParcels   int64   `json:"totalParcels"`
	Booked         int64   `json:"booked"`
	Accepted       int64   `json:"accepted"`
	InTransit      int64   `json:"inTransit"`
	OutForDelivery int64   `json:"outForDelivery"`
	Delivered      int64   `json:"delivered"`
	Cancelled      int64   `json:"cancelled"`
	Revenue        float64 `json:"revenue"`
}
