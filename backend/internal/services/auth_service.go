package services

import (
	"errors"

	"golang.org/x/crypto/bcrypt"

	"nik-ai-postal/backend/internal/dto"
	"nik-ai-postal/backend/internal/models"
	"nik-ai-postal/backend/internal/repository"
)

func Register(req dto.RegisterRequest) error {

	// Check if email already exists
	existingUser, _ := repository.FindUserByEmail(req.Email)

	if existingUser != nil {
		return errors.New("email already registered")
	}

	// Hash password
	hashedPassword, err := bcrypt.GenerateFromPassword(
		[]byte(req.Password),
		bcrypt.DefaultCost,
	)

	if err != nil {
		return err
	}

	// Create user model
	user := models.User{
		FullName:     req.FullName,
		Email:        req.Email,
		Phone:        req.Phone,
		PasswordHash: string(hashedPassword),
		Role:         "CUSTOMER",
	}

	// Save to database
	return repository.CreateUser(&user)
}