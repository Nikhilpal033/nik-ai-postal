package repository

import (
	"nik-ai-postal/backend/internal/database"
	"nik-ai-postal/backend/internal/models"
)

func CreateParcel(parcel *models.Parcel) error {
	return database.DB.Create(parcel).Error
}

func GetParcelsByUserID(userID uint) ([]models.Parcel, error) {
	var parcels []models.Parcel

	err := database.DB.
		Where("user_id = ?", userID).
		Find(&parcels).Error

	if err != nil {
		return nil, err
	}

	return parcels, nil
}
func GetLastParcel() (*models.Parcel, error) {

	var parcel models.Parcel

	err := database.DB.
		Order("id DESC").
		First(&parcel).Error

	if err != nil {
		return nil, err
	}

	return &parcel, nil
}
func GetLastTrackingNumber() (string, error) {
	var parcel models.Parcel

	err := database.DB.
		Order("id DESC").
		Select("tracking_number").
		First(&parcel).Error

	if err != nil {
		return "", err
	}

	return parcel.TrackingNumber, nil
}
func UpdateParcel(parcel *models.Parcel) error {
	return database.DB.Save(parcel).Error
}

func FindParcelByTrackingNumber(trackingNumber string) (*models.Parcel, error) {
	var parcel models.Parcel

	err := database.DB.
		Where("tracking_number = ?", trackingNumber).
		First(&parcel).Error

	if err != nil {
		return nil, err
	}

	return &parcel, nil
}
func UpdateParcelStatus(trackingNumber string, status string) error {

	return database.DB.
		Model(&models.Parcel{}).
		Where("tracking_number = ?", trackingNumber).
		Update("status", status).Error
}
