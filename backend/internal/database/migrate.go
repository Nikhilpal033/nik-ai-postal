package database

import (
	"log"

	"nik-ai-postal/backend/internal/models"
)

func Migrate() {
	err := DB.AutoMigrate(
		&models.User{},
		&models.Parcel{},
	)

	if err != nil {
		log.Fatal("Migration failed:", err)
	}

	log.Println("✅ Database migrated successfully")
}

/*package database       v1

import (
	"nik-ai-postal/backend/internal/models"
)
import (
	"log"

	"nik-ai-postal/backend/internal/models"
)

func Migrate() {
	err := DB.AutoMigrate(
		&models.User{},
	)

	if err != nil {
		log.Fatal("Migration failed:", err)
	}

	log.Println("Database migrated successfully")
}*/
