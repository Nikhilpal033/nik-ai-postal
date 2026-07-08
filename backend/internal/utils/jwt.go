package utils

import (
	"time"

	"github.com/golang-jwt/jwt/v5"

	"nik-ai-postal/backend/internal/config"
)

func GenerateToken(userID uint, email string, role string) (string, error) {
	claims := jwt.MapClaims{
		"userId": userID,
		"email":  email,
		"role":   role,
		"exp":    time.Now().Add(24 * time.Hour).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	return token.SignedString([]byte(config.AppConfig.JWTSecret))
}
