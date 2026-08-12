using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CheesecakeFactory.Data
{
    public class OrderRepository
    {
        private readonly string _connectionString;
        public OrderRepository(string connectionString)
        {
            _connectionString = connectionString;
        }
        public void Add(Order order)
        {
            using var ctx = new CheeseCakeDataContext(_connectionString);
            ctx.Orders.Add(order);
            ctx.SaveChanges();

        }
        public List<Order> GetOrders()
        {
            using var ctx = new CheeseCakeDataContext(_connectionString);
            return ctx.Orders.ToList();
        }
        public Order Get(int id) 
        {
            using var ctx = new CheeseCakeDataContext(_connectionString);
            return ctx.Orders.FirstOrDefault(x => x.Id == id);

        }

        public PendingWhatsAppOrder AddPendingWhatsAppOrder(PendingWhatsAppOrder order)
        {
            using var ctx = new CheeseCakeDataContext(_connectionString);
            ctx.PendingWhatsAppOrders.Add(order);
            ctx.SaveChanges();
            return order;
        }

        public List<PendingWhatsAppOrder> GetPendingWhatsAppOrders()
        {
            using var ctx = new CheeseCakeDataContext(_connectionString);
            return ctx.PendingWhatsAppOrders.OrderByDescending(order => order.CreatedAt).ToList();
        }

        public bool SubmitPendingWhatsAppOrder(int id)
        {
            using var ctx = new CheeseCakeDataContext(_connectionString);
            var pendingOrder = ctx.PendingWhatsAppOrders.FirstOrDefault(order => order.Id == id);
            if (pendingOrder is null)
            {
                return false;
            }

            var toppingCount = string.IsNullOrWhiteSpace(pendingOrder.Toppings)
                ? 0
                : pendingOrder.Toppings.Split(',', StringSplitOptions.RemoveEmptyEntries).Length;
            ctx.Orders.Add(new Order
            {
                BaseFlavor = pendingOrder.BaseFlavor,
                Toppings = pendingOrder.Toppings,
                Quantity = pendingOrder.Quantity,
                Price = (decimal)(49.99 + toppingCount * 3.95) * pendingOrder.Quantity,
                SpecialRequests = pendingOrder.SpecialRequests,
                CustumerName = pendingOrder.CustumerName,
                Email = pendingOrder.Email,
                DeliveryDate = pendingOrder.DeliveryDate ?? DateOnly.FromDateTime(DateTime.Today)
            });
            ctx.PendingWhatsAppOrders.Remove(pendingOrder);
            ctx.SaveChanges();
            return true;
        }

    }
}
