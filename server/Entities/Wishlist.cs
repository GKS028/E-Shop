using JWT_Auth.Entities;

namespace server.Entities
{
    public class Wishlist
    {
        public int Id { get; set; }
        public int UserId { get; set; }
         
        public User? User { get; set; }
        public ICollection<WhishListItem> WhishListItems { get; set; } = new List<WhishListItem>();
    }
}
