package database

import (
	"fmt"
	"log"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"

	"nik-ai-postal/backend/internal/config"
)

var DB *gorm.DB

func Connect() {

	// Production (Neon / Render)
	if config.AppConfig.DatabaseURL != "" {

		db, err := gorm.Open(
			postgres.Open(config.AppConfig.DatabaseURL),
			&gorm.Config{},
		)

		if err != nil {
			log.Fatal("❌ Failed to connect to PostgreSQL:", err)
		}

		DB = db

		log.Println("✅ Connected to Neon PostgreSQL")

		return
	}

	// Local Development (Docker)
	dsn := fmt.Sprintf(
		"host=%s port=%s user=%s password=%s dbname=%s sslmode=disable",
		config.AppConfig.DBHost,
		config.AppConfig.DBPort,
		config.AppConfig.DBUser,
		config.AppConfig.DBPassword,
		config.AppConfig.DBName,
	)

	db, err := gorm.Open(
		postgres.Open(dsn),
		&gorm.Config{},
	)

	if err != nil {
		log.Fatal("❌ Failed to connect to PostgreSQL:", err)
	}

	DB = db

	log.Println("✅ Connected to Local PostgreSQL")
}

/*
func Connect() {
	dsn := fmt.Sprintf(
		"host=%s port=%s user=%s password=%s dbname=%s sslmode=disable",
		config.AppConfig.DBHost,
		config.AppConfig.DBPort,
		config.AppConfig.DBUser,
		config.AppConfig.DBPassword,
		config.AppConfig.DBName,
	)

	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})

	if err != nil {
		log.Fatal("❌ Failed to connect to PostgreSQL:", err)
	}

	DB = db

	log.Println("✅ Connected to PostgreSQL")
}*/
