
namespace server.Dto
{
    public class AddWishlistItemDto
    {
        public int UserId { get; set; }
        public int ProductId { get; set; }
    }

    public class WishListItemResDto
    {
        public int Id { get; set; }

        public int ProductId { get; set; }

        // Product can be null when not loaded
        public ProductResDto? Product { get; set; }
    }
}
