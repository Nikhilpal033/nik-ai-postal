// @title Nik AI Postal API
// @version 1.0
// @description REST API for Nik AI Postal Management System.
// @host localhost:8081
// @BasePath /

package main

/*import (
	"nik-ai-postal/backend/internal/models"
)//added by me just*/
import (
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"

	_ "nik-ai-postal/backend/docs"
)

import (
	"nik-ai-postal/backend/internal/middleware"
)
import (
	"nik-ai-postal/backend/internal/handlers"
)
import (
	"nik-ai-postal/backend/internal/config"
)
import (
	"log"
)

import (
	"net/http"

	"github.com/gin-gonic/gin"
)
import (
	"nik-ai-postal/backend/internal/database"
)
import (
	"time"

	"github.com/gin-contrib/cors"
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
	router.Use(cors.New(cors.Config{
		AllowOrigins: []string{
			"http://localhost:5173",
		},

		AllowMethods: []string{
			"GET",
			"POST",
			"PUT",
			"PATCH",
			"DELETE",
			"OPTIONS",
		},

		AllowHeaders: []string{
			"Origin",
			"Content-Type",
			"Authorization",
		},

		ExposeHeaders: []string{
			"Content-Length",
		},

		AllowCredentials: true,

		MaxAge: 12 * time.Hour,
	}))

	// Health check route
	router.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "Welcome to Nik AI Postal 🚀",
			"status":  "Server is running",
		})
	})

	router.POST("/api/v1/auth/register", handlers.Register)
	router.POST("/api/v1/auth/login", handlers.Login)

	// Parcel Routes
	parcelRoutes := router.Group("/api/v1/parcels")
	// AI Routes
	// AI Routes
	// AI Routes
	aiRoutes := router.Group("/api/v1/ai")
	aiRoutes.Use(
		middleware.JWTAuth(),
		middleware.AdminOnly(),
	)

	{
		aiRoutes.POST(
			"/summary",
			handlers.GenerateAISummary,
		)

		aiRoutes.POST(
			"/chat",
			handlers.ChatWithAI,
		)
	}
	parcelRoutes.Use(middleware.JWTAuth())

	{
		parcelRoutes.POST("", handlers.BookParcel)
		parcelRoutes.GET("", handlers.GetMyParcels)
		parcelRoutes.GET("/:trackingNumber", handlers.TrackParcel)

		parcelRoutes.PATCH(
			"/:trackingNumber/status",
			middleware.AdminOnly(),
			handlers.UpdateParcelStatus,
		)
	}

	// Dashboard Routes
	dashboardRoutes := router.Group("/api/v1/dashboard")
	dashboardRoutes.Use(
		middleware.JWTAuth(),
		middleware.AdminOnly(),
	)

	{
		dashboardRoutes.GET(
			"/stats",
			handlers.GetDashboardStats,
		)

		dashboardRoutes.GET(
			"/recent",
			handlers.GetRecentParcels,
		)
	}
	router.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))
	// Start server
	//router.Run(":" + config.AppConfig.AppPort)
	//router.Run(":8081")
	log.Fatal(router.Run(":" + config.AppConfig.AppPort))
}
