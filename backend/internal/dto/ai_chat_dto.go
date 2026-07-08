package dto

type AIChatRequest struct {
	Message string `json:"message"`
}

type AIChatResponse struct {
	Reply string `json:"reply"`
}
