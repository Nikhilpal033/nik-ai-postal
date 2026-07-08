package services

import (
	"errors"

	"nik-ai-postal/backend/internal/database"
	"nik-ai-postal/backend/internal/dto"
	"nik-ai-postal/backend/internal/models"
	"nik-ai-postal/backend/internal/repository"
	"nik-ai-postal/backend/internal/utils"
)

/*
import (

	"fmt"
	"strconv"
	"strings"

)
*/func BookParcel(userID uint, req dto.ParcelRequest) (*models.Parcel, error) {

	var lastParcel models.Parcel

	database.DB.
		Order("id DESC").
		First(&lastParcel)

	trackingNumber := utils.GenerateTrackingNumber(lastParcel.ID + 1)

	parcel := models.Parcel{
		TrackingNumber: trackingNumber,

		ArticleType: req.ArticleType,

		SenderName:   req.SenderName,
		SenderMobile: req.SenderMobile,

		ReceiverName:   req.ReceiverName,
		ReceiverMobile: req.ReceiverMobile,

		SourcePIN:      req.SourcePIN,
		DestinationPIN: req.DestinationPIN,

		WeightGrams: req.WeightGrams,
		Amount:      req.Amount,

		Status: models.StatusBooked,

		UserID: userID,
	}

	err := repository.CreateParcel(&parcel)

	if err != nil {
		return nil, err
	}

	return &parcel, nil
}
func GetMyParcels(userID uint) ([]models.Parcel, error) {
	return repository.GetParcelsByUserID(userID)
}

func TrackParcel(trackingNumber string) (*models.Parcel, error) {
	return repository.FindParcelByTrackingNumber(trackingNumber)
}

func UpdateParcelStatus(trackingNumber string, status string) error {

	if !utils.IsValidParcelStatus(status) {
		return errors.New("invalid parcel status")
	}

	return repository.UpdateParcelStatus(trackingNumber, status)
}
