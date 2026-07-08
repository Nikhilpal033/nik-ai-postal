package repository

import (
	"nik-ai-postal/backend/internal/database"
	"nik-ai-postal/backend/internal/dto"
	"nik-ai-postal/backend/internal/models"
)

func GetDashboardStats() (*dto.DashboardStatsResponse, error) {

	var stats dto.DashboardStatsResponse

	// Total Parcels
	database.DB.Model(&models.Parcel{}).Count(&stats.TotalParcels)

	// BOOKED
	database.DB.Model(&models.Parcel{}).
		Where("status = ?", models.StatusBooked).
		Count(&stats.Booked)

	// ACCEPTED
	database.DB.Model(&models.Parcel{}).
		Where("status = ?", models.StatusAccepted).
		Count(&stats.Accepted)

	// IN TRANSIT
	database.DB.Model(&models.Parcel{}).
		Where("status = ?", models.StatusInTransit).
		Count(&stats.InTransit)

	// OUT FOR DELIVERY
	database.DB.Model(&models.Parcel{}).
		Where("status = ?", models.StatusOutForDelivery).
		Count(&stats.OutForDelivery)

	// DELIVERED
	database.DB.Model(&models.Parcel{}).
		Where("status = ?", models.StatusDelivered).
		Count(&stats.Delivered)

	// CANCELLED
	database.DB.Model(&models.Parcel{}).
		Where("status = ?", models.StatusCancelled).
		Count(&stats.Cancelled)

	// Revenue
	database.DB.Model(&models.Parcel{}).
		Select("COALESCE(SUM(amount),0)").
		Scan(&stats.Revenue)

	return &stats, nil
}
func GetRecentParcels(limit int) ([]models.Parcel, error) {

	var parcels []models.Parcel

	err := database.DB.
		Order("created_at DESC").
		Limit(limit).
		Find(&parcels).Error

	if err != nil {
		return nil, err
	}

	return parcels, nil
}
