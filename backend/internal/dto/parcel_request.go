package dto

type ParcelRequest struct {
	ArticleType    string  `json:"articleType" binding:"required"`
	SenderName     string  `json:"senderName" binding:"required"`
	SenderMobile   string  `json:"senderMobile"`
	ReceiverName   string  `json:"receiverName" binding:"required"`
	ReceiverMobile string  `json:"receiverMobile"`
	SourcePIN      string  `json:"sourcePIN" binding:"required,len=6"`
	DestinationPIN string  `json:"destinationPIN" binding:"required,len=6"`
	WeightGrams    int     `json:"weightGrams" binding:"required"`
	Amount         float64 `json:"amount" binding:"required"`
}
