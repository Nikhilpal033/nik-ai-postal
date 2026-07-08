package services

import (
	"fmt"
	"nik-ai-postal/backend/internal/ai"
	"regexp"
)

func GenerateDashboardSummary() (string, error) {

	stats, err := GetDashboardStats()
	if err != nil {
		return "", err
	}

	prompt := fmt.Sprintf(`
Generate a concise dashboard summary for a postal administrator.

Today's Statistics:

Total Parcels: %d
Booked: %d
Accepted: %d
In Transit: %d
Out For Delivery: %d
Delivered: %d
Cancelled: %d
Revenue: ₹%.2f

Write the summary in 4-5 bullet points.
`,
		stats.TotalParcels,
		stats.Booked,
		stats.Accepted,
		stats.InTransit,
		stats.OutForDelivery,
		stats.Delivered,
		stats.Cancelled,
		stats.Revenue,
	)

	return ai.GenerateSummary(prompt)
}
func GenerateOperationalRecommendations() (string, error) {

	stats, err := GetDashboardStats()
	if err != nil {
		return "", err
	}

	prompt := fmt.Sprintf(`
You are an AI operations assistant for a Postal Management System.

Today's Dashboard Statistics:

Total Parcels: %d
Booked: %d
Accepted: %d
In Transit: %d
Out For Delivery: %d
Delivered: %d
Cancelled: %d
Revenue: ₹%.2f

Analyze today's operations.

Provide:
1. Any operational issues.
2. Positive observations.
3. Recommendations for the postal administrator.

Rules:
- Base your answer only on the provided statistics.
- Do not invent information.
- Keep the response to 4-6 bullet points.
- Write professionally.
`,
		stats.TotalParcels,
		stats.Booked,
		stats.Accepted,
		stats.InTransit,
		stats.OutForDelivery,
		stats.Delivered,
		stats.Cancelled,
		stats.Revenue,
	)

	return ai.GenerateSummary(prompt)
}
func ChatWithAI(message string) (string, error) {
	re := regexp.MustCompile(`NIK\d+`)

	trackingNumber := re.FindString(message)

	if trackingNumber != "" {
		return TrackParcelWithAI(trackingNumber)
	}
	recommendationRegex := regexp.MustCompile(`(?i)issue|issues|problem|recommend|recommendation|advice|health`)

	if recommendationRegex.MatchString(message) {
		return GenerateOperationalRecommendations()
	}

	summaryRegex := regexp.MustCompile(`(?i)summary|summarize|overview|report|activity`)

	if summaryRegex.MatchString(message) {
		return GenerateDashboardSummary()
	}

	stats, err := GetDashboardStats()
	if err != nil {
		return "", err
	}

	prompt := fmt.Sprintf(`
You are an AI assistant for a Postal Management System.

You must answer ONLY using the information below.

Dashboard Statistics:
- Total Parcels: %d
- Booked: %d
- Accepted: %d
- In Transit: %d
- Out For Delivery: %d
- Delivered: %d
- Cancelled: %d
- Revenue: ₹%.2f

User Question:
%s

Rules:
1. Answer the user's question directly.
2. Do not ask another question.
3. Do not invent information.
4. If the answer cannot be determined from the dashboard statistics, politely say so.
5. Keep the answer short and professional.
`,
		stats.TotalParcels,
		stats.Booked,
		stats.Accepted,
		stats.InTransit,
		stats.OutForDelivery,
		stats.Delivered,
		stats.Cancelled,
		stats.Revenue,
		message,
	)

	return ai.GenerateSummary(prompt)
}
func TrackParcelWithAI(trackingNumber string) (string, error) {

	parcel, err := TrackParcel(trackingNumber)
	if err != nil {
		return "", err
	}

	prompt := fmt.Sprintf(`
You are an AI assistant for a Postal Management System.

Parcel Details:

Tracking Number: %s
Article Type: %s
Sender: %s
Receiver: %s
Source PIN: %s
Destination PIN: %s
Weight: %d grams
Amount: ₹%.2f
Current Status: %s

The user wants to know the status of this parcel.

Explain:
1. What the current status means.
2. What usually happens next.
3. Keep the answer professional.
4. Do not invent any information.
5. Keep it under 3 sentences.
`,
		parcel.TrackingNumber,
		parcel.ArticleType,
		parcel.SenderName,
		parcel.ReceiverName,
		parcel.SourcePIN,
		parcel.DestinationPIN,
		parcel.WeightGrams,
		parcel.Amount,
		parcel.Status,
	)

	return ai.GenerateSummary(prompt)
}
