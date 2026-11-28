using server.Entities;
using server.Dto;

namespace server.Interface.Services
{
    public interface IWhishListService
    {
        Task<Wishlist?> GetWishlistIncludeProductAsync(int userId);

        Task AddToWishlistAsync(int userId, int productId);

        Task RemoveFromWishlistAsync(int userId, int productId);
    }
}