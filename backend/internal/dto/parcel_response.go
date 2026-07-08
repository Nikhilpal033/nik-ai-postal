package dto

type ParcelResponse struct {
	TrackingNumber string `json:"trackingNumber"`
	ArticleType    string `json:"articleType"`

	SenderName   string `json:"senderName"`
	ReceiverName string `json:"receiverName"`

	SourcePIN      string `json:"sourcePIN"`
	DestinationPIN string `json:"destinationPIN"`

	WeightGrams int     `json:"weightGrams"`
	Amount      float64 `json:"amount"`

	Status string `json:"status"`
}
