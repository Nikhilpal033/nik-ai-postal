package services

import (
	"errors"

	"golang.org/x/crypto/bcrypt"

	"nik-ai-postal/backend/internal/dto"
	"nik-ai-postal/backend/internal/models"
	"nik-ai-postal/backend/internal/repository"
	"nik-ai-postal/backend/internal/utils"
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
func Login(req dto.LoginRequest) (string, error) {

	user, err := repository.FindUserByEmail(req.Email)

	if err != nil {
		return "", err
	}

	if user == nil {
		return "", errors.New("invalid email or password")
	}

	err = bcrypt.CompareHashAndPassword(
		[]byte(user.PasswordHash),
		[]byte(req.Password),
	)

	if err != nil {
		return "", errors.New("invalid email or password")
	}

	token, err := utils.GenerateToken(
		user.ID,
		user.Email,
		user.Role,
	)

	if err != nil {
		return "", err
	}

	return token, nil
}
