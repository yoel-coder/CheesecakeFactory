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
        public OrdersController(IConfiguration configuration)
        {
            _connectionstring = configuration.GetConnectionString("ConStr");
        }

        [HttpPost]
        [Route("addOrder")]

        public void AddOrder([FromBody] Order order)
        {
            var OrderRepository = new OrderRepository(_connectionstring);
            OrderRepository.Add(order);

        }
        [HttpGet]
        [Route("getOrders")]
        public List<Order> GetOrders()
        {
            var OrderRepository = new OrderRepository(_connectionstring);
            return OrderRepository.GetOrders();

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