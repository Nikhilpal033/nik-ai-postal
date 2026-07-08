package handlers

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"

	"nik-ai-postal/backend/internal/dto"
	"nik-ai-postal/backend/internal/services"
)

func BookParcel(c *gin.Context) {

	var req dto.ParcelRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Invalid request",
			"error":   err.Error(),
		})
		return
	}

	log.Println("Parcel Request:", req)

	userID := c.MustGet("userID").(uint)

	parcel, err := services.BookParcel(userID, req)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"success":        true,
		"trackingNumber": parcel.TrackingNumber,
		"status":         parcel.Status,
	})
}
func GetMyParcels(c *gin.Context) {

	userID := c.MustGet("userID").(uint)

	parcels, err := services.GetMyParcels(userID)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Failed to fetch parcels",
		})
		return
	}

	response := dto.ToParcelResponseList(parcels)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    response,
	})
}
func TrackParcel(c *gin.Context) {

	trackingNumber := c.Param("trackingNumber")

	parcel, err := services.TrackParcel(trackingNumber)

	if err != nil {
		response := dto.ToParcelResponse(*parcel)

		c.JSON(http.StatusOK, gin.H{
			"success": true,
			"data":    response,
		})
		return
	}

	response := dto.ToParcelResponse(*parcel)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    response,
	})
}
func UpdateParcelStatus(c *gin.Context) {

	trackingNumber := c.Param("trackingNumber")

	var req dto.UpdateStatusRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Invalid request",
		})
		return
	}

	err := services.UpdateParcelStatus(trackingNumber, req.Status)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Parcel status updated successfully",
	})
}
