package services

import (
	"nik-ai-postal/backend/internal/dto"
	"nik-ai-postal/backend/internal/repository"
)

func GetDashboardStats() (*dto.DashboardStatsResponse, error) {

	stats, err := repository.GetDashboardStats()

	if err != nil {
		return nil, err
	}

	return stats, nil
}
func GetRecentParcels() ([]dto.ParcelResponse, error) {

	parcels, err := repository.GetRecentParcels(5)

	if err != nil {
		return nil, err
	}

	return dto.ToParcelResponseList(parcels), nil
}
