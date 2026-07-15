using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CheesecakeFactory.Data
{
    public class Order
    {
        public int Id { get; set; }
        public string BaseFlavor { get; set; }
        public string Toppings { get; set; }
        public decimal Price { get; set; }
        public int Quantity { get; set; }
        public string SpecialRequests { get; set; }
        public string CustumerName { get; set; }
        public string Email { get; set; }
        public DateOnly DeliveryDate { get; set; }



    }
}
