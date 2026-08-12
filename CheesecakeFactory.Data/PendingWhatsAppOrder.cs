namespace CheesecakeFactory.Data;

public class PendingWhatsAppOrder
{
    public int Id { get; set; }
    public string BaseFlavor { get; set; }
    public string Toppings { get; set; }
    public int Quantity { get; set; }
    public string SpecialRequests { get; set; }
    public string CustumerName { get; set; }
    public string Email { get; set; }
    public DateOnly? DeliveryDate { get; set; }
    public string OriginalMessage { get; set; }
    public DateTime CreatedAt { get; set; }
}
