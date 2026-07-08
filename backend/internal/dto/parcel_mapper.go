package dto

import "nik-ai-postal/backend/internal/models"

func ToParcelResponse(parcel models.Parcel) ParcelResponse {
	return ParcelResponse{
		TrackingNumber: parcel.TrackingNumber,
		ArticleType:    parcel.ArticleType,

		SenderName:   parcel.SenderName,
		ReceiverName: parcel.ReceiverName,

		SourcePIN:      parcel.SourcePIN,
		DestinationPIN: parcel.DestinationPIN,

		WeightGrams: parcel.WeightGrams,
		Amount:      parcel.Amount,

		Status: parcel.Status,
	}
}

func ToParcelResponseList(parcels []models.Parcel) []ParcelResponse {
	response := make([]ParcelResponse, 0, len(parcels))

	for _, p := range parcels {
		response = append(response, ToParcelResponse(p))
	}

	return response
}
