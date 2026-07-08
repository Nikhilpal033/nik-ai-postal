package models

import "gorm.io/gorm"

type Parcel struct {
	gorm.Model

	TrackingNumber string `gorm:"unique;not null"`

	ArticleType string `gorm:"not null"`

	SenderName   string `gorm:"not null"`
	SenderMobile string

	ReceiverName   string `gorm:"not null"`
	ReceiverMobile string

	SourcePIN      string `gorm:"not null"`
	DestinationPIN string `gorm:"not null"`

	WeightGrams int `gorm:"not null"`

	Amount float64

	Status string `gorm:"default:'BOOKED'"`

	UserID uint
}
