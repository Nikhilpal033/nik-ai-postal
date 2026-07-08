package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"nik-ai-postal/backend/internal/services"
)

func GetDashboardStats(c *gin.Context) {

	stats, err := services.GetDashboardStats()

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Failed to fetch dashboard statistics",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    stats,
	})
}
func GetRecentParcels(c *gin.Context) {

	parcels, err := services.GetRecentParcels()

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Failed to fetch recent parcels",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    parcels,
	})
}
