package main

import (
	"fmt"

	"nik-ai-postal/backend/internal/config"
	"nik-ai-postal/backend/internal/database"
	"nik-ai-postal/backend/internal/services" //ai"
)

func main() {
	config.LoadConfig()

	database.Connect()

	response, err := services.GenerateDashboardSummary()

	if err != nil {
		panic(err)
	}

	fmt.Println(response)
}
