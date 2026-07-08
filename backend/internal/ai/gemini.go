package ai

import (
	"context"
	"fmt"

	"google.golang.org/genai"

	"nik-ai-postal/backend/internal/config"
)

func GenerateSummary(prompt string) (string, error) {

	ctx := context.Background()

	client, err := genai.NewClient(ctx, &genai.ClientConfig{
		APIKey: config.AppConfig.GeminiAPIKey,
	})

	if err != nil {
		return "", err
	}

	result, err := client.Models.GenerateContent(
		ctx,
		"gemini-2.5-flash",
		genai.Text(prompt),
		nil,
	)

	if err != nil {
		return "", err
	}

	if result.Text() == "" {
		return "", fmt.Errorf("empty response from Gemini")
	}

	return result.Text(), nil
}
