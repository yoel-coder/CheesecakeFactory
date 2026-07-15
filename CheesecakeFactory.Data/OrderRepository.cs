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
        private readonly string _connnectionString;
        public OrderRepository(string connectionString)
        {
            _connnectionString = connectionString;
        }
        public void Add(Order order)
        {
            using var ctx = new CheeseCakeDataContext(_connnectionString);
            ctx.Orders.Add(order);
            ctx.SaveChanges();

        }
        public List<Order> GetOrders()
        {
            using var ctx = new CheeseCakeDataContext(_connnectionString);
            return ctx.Orders.ToList();
        }
        public Order Get(int id) 
        {
            using var ctx = new CheeseCakeDataContext(_connnectionString);
            return ctx.Orders.FirstOrDefault(x => x.Id == id);

        }

    }
}
