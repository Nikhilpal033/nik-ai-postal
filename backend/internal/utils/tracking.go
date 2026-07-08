package utils

import (
	"fmt"
	"time"
)

func GenerateTrackingNumber(sequence uint) string {
	year := time.Now().Year()

	return fmt.Sprintf(
		"NIK%d%06d",
		year,
		sequence,
	)
}
