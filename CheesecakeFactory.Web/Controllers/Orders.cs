using CheesecakeFactory.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CheesecakeFactory.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private readonly string _connectionstring;
        private readonly WhatsAppOrderParser _whatsAppOrderParser;
        public OrdersController(IConfiguration configuration, WhatsAppOrderParser whatsAppOrderParser)
        {
            _connectionstring = configuration.GetConnectionString("ConStr");
            _whatsAppOrderParser = whatsAppOrderParser;
        }

        [HttpPost]
        [Route("addOrder")]

        public void AddOrder([FromBody] Order order)
        {
            var OrderRepository = new OrderRepository(_connectionstring);
            OrderRepository.Add(order);

        }

        [HttpPost]
        [Route("parseWhatsAppOrder")]
        public async Task<ActionResult<WhatsAppOrderResult>> ParseWhatsAppOrder(
            [FromBody] WhatsAppOrderRequest request,
            CancellationToken cancellationToken)
        {
            if (string.IsNullOrWhiteSpace(request.Message))
            {
                return BadRequest("Please enter a WhatsApp message.");
            }

            try
            {
                var parsedOrder = await _whatsAppOrderParser.ParseAsync(request.Message, cancellationToken);
                var pendingOrder = new PendingWhatsAppOrder
                {
                    BaseFlavor = parsedOrder.BaseFlavor,
                    Toppings = string.Join(',', parsedOrder.Toppings),
                    Quantity = parsedOrder.Quantity,
                    SpecialRequests = parsedOrder.SpecialRequests,
                    CustumerName = parsedOrder.CustumerName,
                    Email = parsedOrder.Email,
                    DeliveryDate = DateOnly.TryParse(parsedOrder.DeliveryDate, out var deliveryDate) ? deliveryDate : null,
                    OriginalMessage = request.Message,
                    CreatedAt = DateTime.UtcNow
                };
                var repository = new OrderRepository(_connectionstring);
                repository.AddPendingWhatsAppOrder(pendingOrder);
                return Ok(new { pendingOrder.Id });
            }
            catch (InvalidOperationException exception)
            {
                return Problem(exception.Message, statusCode: StatusCodes.Status503ServiceUnavailable);
            }
            catch (HttpRequestException)
            {
                return Problem("The AI service could not be reached. Please try again.", statusCode: StatusCodes.Status502BadGateway);
            }
        }
        [HttpGet]
        [Route("getOrders")]
        public List<Order> GetOrders()
        {
            var OrderRepository = new OrderRepository(_connectionstring);
            return OrderRepository.GetOrders();

        }

        [HttpGet]
        [Route("getPendingWhatsAppOrders")]
        public List<PendingWhatsAppOrder> GetPendingWhatsAppOrders()
        {
            var orderRepository = new OrderRepository(_connectionstring);
            return orderRepository.GetPendingWhatsAppOrders();
        }

        [HttpPost]
        [Route("submitPendingWhatsAppOrder")]
        public ActionResult SubmitPendingWhatsAppOrder(int id)
        {
            var orderRepository = new OrderRepository(_connectionstring);
            return orderRepository.SubmitPendingWhatsAppOrder(id) ? Ok() : NotFound();
        }
        [HttpGet]
        [Route("getOrderById")]
        public Order GetOrder(int id)
        {

            var OrderRepository = new OrderRepository(_connectionstring);
            return OrderRepository.Get(id);

        }
    }

}
