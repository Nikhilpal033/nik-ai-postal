package utils

import "nik-ai-postal/backend/internal/models"

func IsValidParcelStatus(status string) bool {
	switch status {
	case models.StatusBooked,
		models.StatusAccepted,
		models.StatusInTransit,
		models.StatusOutForDelivery,
		models.StatusDelivered,
		models.StatusCancelled:
		return true
	default:
		return false
	}
}
