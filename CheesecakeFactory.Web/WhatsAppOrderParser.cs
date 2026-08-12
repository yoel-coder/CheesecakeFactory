using System.Net.Http.Json;
using System.Text.Json;
using CheesecakeFactory.Data;

namespace CheesecakeFactory.Web;

public sealed class WhatsAppOrderParser
{
    private const string CourseKey = "2bcfc30984b7ca5391ee6fa8da398f19e54eaaed721870bb";
    private const string OllamaUrl = "https://api.lit-ai-demo.com/api/generate";
    private const string Model = "llama3.1:8b";

    private static readonly string[] AllowedBases = ["carmel", "browny", "cookie"];
    private static readonly string[] AllowedToppings =
    [
        "Strawberries", "Chocolate Chips", "Whipped Cream", "Caramel Sauce",
        "Blueberries", "Crushed Oreos", "Raspberries", "Chopped Pecans"
    ];

    private readonly HttpClient _httpClient;

    public WhatsAppOrderParser(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<WhatsAppOrderResult> ParseAsync(string message, CancellationToken cancellationToken)
    {
        var request = new HttpRequestMessage(HttpMethod.Post, OllamaUrl);
        request.Headers.Add("x-course-key", CourseKey);
        request.Content = JsonContent.Create(new
        {
            model = Model,
            stream = false,
            format = "json",
            prompt = $"""
                Extract a cheesecake order from this customer's WhatsApp message. Return JSON only, with these exact keys:
                baseFlavor (one of {string.Join(", ", AllowedBases)} or empty string), toppings (array containing only: {string.Join(", ", AllowedToppings)}), quantity (positive integer, default 1), specialRequests (string), custumerName (string), email (string), deliveryDate (YYYY-MM-DD string or empty string), clarificationNeeded (boolean), clarificationMessage (string).
                Never invent values. A date without a year may only be used if it is unambiguous; otherwise set clarificationNeeded true.

                Customer message:
                {message}
                """
        });

        using var response = await _httpClient.SendAsync(request, cancellationToken);
        response.EnsureSuccessStatusCode();
        var ollamaResponse = await response.Content.ReadFromJsonAsync<OllamaGenerateResponse>(cancellationToken: cancellationToken);
        if (string.IsNullOrWhiteSpace(ollamaResponse?.Response))
        {
            throw new InvalidOperationException("The AI service returned an empty response.");
        }

        var parsed = JsonSerializer.Deserialize<WhatsAppOrderResult>(ollamaResponse.Response,
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        if (parsed is null)
        {
            throw new InvalidOperationException("The AI service returned an invalid order.");
        }

        parsed.BaseFlavor = AllowedBases.Contains(parsed.BaseFlavor ?? "", StringComparer.OrdinalIgnoreCase)
            ? parsed.BaseFlavor.ToLowerInvariant() : "";
        parsed.Toppings = (parsed.Toppings ?? [])
            .Where(t => AllowedToppings.Contains(t, StringComparer.OrdinalIgnoreCase))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();
        parsed.Quantity = Math.Max(1, parsed.Quantity);
        return parsed;
    }
}

public sealed class WhatsAppOrderRequest
{
    public string Message { get; set; } = string.Empty;
}

public sealed class WhatsAppOrderResult
{
    public string BaseFlavor { get; set; } = string.Empty;
    public List<string> Toppings { get; set; } = [];
    public int Quantity { get; set; } = 1;
    public string SpecialRequests { get; set; } = string.Empty;
    public string CustumerName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string DeliveryDate { get; set; } = string.Empty;
    public bool ClarificationNeeded { get; set; }
    public string ClarificationMessage { get; set; } = string.Empty;
}

public sealed class OllamaGenerateResponse
{
    public string Response { get; set; }
}
