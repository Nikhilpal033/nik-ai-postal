package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"nik-ai-postal/backend/internal/dto"
	"nik-ai-postal/backend/internal/services"
)

func GenerateAISummary(c *gin.Context) {

	summary, err := services.GenerateDashboardSummary()

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Failed to generate AI summary",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": dto.AISummaryResponse{
			Summary: summary,
		},
	})
}
func ChatWithAI(c *gin.Context) {

	var req dto.AIChatRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Invalid request",
		})
		return
	}

	reply, err := services.ChatWithAI(req.Message)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Failed to generate AI response",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": dto.AIChatResponse{
			Reply: reply,
		},
	})
}
