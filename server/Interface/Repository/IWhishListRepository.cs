using server.Entities;

using server.Entities;

namespace server.Interface.Repository
{
    public interface IWhishListRepository:IGenericRepository<Wishlist>
    {
        Task<Wishlist?> GetWishlistByUserIdAsync(int userId);

        Task<Wishlist?> GetWishlistByUserIdIncludeProductAsync(int userId);

    }
}
