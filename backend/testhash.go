package main

import (
	"fmt"

	"golang.org/x/crypto/bcrypt"
)

func main() {
	hash := "$2a$10$KdswYK7fpvxf8NIz8EpL4OkJaK4NyRweopfFTFGj0LGsNkP.H0TIa"

	err := bcrypt.CompareHashAndPassword(
		[]byte(hash),
		[]byte("Admin@123"),
	)

	if err != nil {
		fmt.Println("❌ Password does NOT match")
	} else {
		fmt.Println("✅ Password matches")
	}
}