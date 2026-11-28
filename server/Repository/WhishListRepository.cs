using JWT_Auth.Data;
using Microsoft.EntityFrameworkCore;
using server.Entities;
using server.Interface.Repository;

namespace server.Repository
{
    public class WhishListRepository : GenericRepository<Wishlist>, IWhishListRepository
    {
        private readonly DataContext _context;

        public WhishListRepository(DataContext context):base(context)
        {
            this._context = context;
        }

        public async Task<Wishlist?> GetWishlistByUserIdAsync(int userId)
        {
            return await _context.Wishlists.Include(w=>w.WhishListItems).FirstOrDefaultAsync(w => w.UserId == userId);
        }

        public async Task<Wishlist?> GetWishlistByUserIdIncludeProductAsync(int userId)
        {
            return await _context.Wishlists
                .Include(w => w.WhishListItems).ThenInclude(wli => wli.Product).ThenInclude(p => p!.Thumbnail)
                .Include(w => w.WhishListItems).ThenInclude(wli => wli.Product).ThenInclude(p => p!.Category)
                .Include(w => w.WhishListItems).ThenInclude(wli => wli.Product).ThenInclude(p => p!.Brand)
                .FirstOrDefaultAsync(w => w.UserId == userId);
        }
    }
}
