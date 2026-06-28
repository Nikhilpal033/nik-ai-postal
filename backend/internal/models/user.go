package models

import (
	"time"

	"gorm.io/gorm"
)

type User struct {
	ID           uint           `gorm:"primaryKey"`
	FullName     string         `gorm:"size:100;not null"`
	Email        string         `gorm:"size:100;unique;not null"`
	PasswordHash string         `gorm:"size:255;not null"`
	Phone        string         `gorm:"size:15"`
	Role         string         `gorm:"size:20;default:CUSTOMER"`

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}