using System.Text.Json.Serialization;

namespace server.Entities
{
    public class WhishListItem
    {
        public int Id { get; set; }
    
        public int ProductId { get; set; }

        public Product? Product { get; set; }

        public int WishlistId { get; set; }

        [JsonIgnore]
        public Wishlist? Wishlist { get; set; }
    }
}
