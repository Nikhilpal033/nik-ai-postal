package main

/*import (
	"nik-ai-postal/backend/internal/models"
)//added by me just*/
import (
    "nik-ai-postal/backend/internal/handlers"
)
import (

    "nik-ai-postal/backend/internal/config"
)
import("log")

import (
	"net/http"

	"github.com/gin-gonic/gin"
)
import(
	"nik-ai-postal/backend/internal/database"
)

func main() {
	config.LoadConfig()
		log.Println("DB Host:", config.AppConfig.DBHost)
log.Println("DB Name:", config.AppConfig.DBName)
log.Println("DB User:", config.AppConfig.DBUser)
	database.Connect()
	database.Migrate()
	// Create a Gin router
	router := gin.Default()

	// Health check route
	router.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "Welcome to Nik AI Postal 🚀",
			"status":  "Server is running",
		})
	})
router.POST("/api/v1/auth/register", handlers.Register)
	// Start server
	router.Run(":"+config.AppConfig.AppPort)
}