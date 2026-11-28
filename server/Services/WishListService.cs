using server.Dto;
using server.Entities;
using server.Dto;
using server.Interface.Repository;
using server.Interface.Services;
using server.Repository;

namespace server.Services
{
    public class WishListService : IWhishListService
    {
        private readonly IWhishListRepository repo;

        private readonly IWhishListItemRepository wishListItemRepository;

        private readonly IProductRepository productRepository;

        public WishListService(IWhishListRepository repo, IWhishListItemRepository wishListItemRepository, IProductRepository productRepository)
        {
            this.repo = repo;
            this.wishListItemRepository = wishListItemRepository;
            this.productRepository = productRepository;
        }

        public async Task<Wishlist?> GetWishlistIncludeProductAsync(int userId)
        {
            return await repo.GetWishlistByUserIdIncludeProductAsync(userId);
        }

        public async Task AddToWishlistAsync(int userId, int productId)
        {
            var Wishlist = await repo.GetWishlistByUserIdAsync(userId);
            if (Wishlist is null)
            {
                Wishlist = new Wishlist
                {
                    UserId = userId,
                    WhishListItems = new List<WhishListItem>()
                };
                await repo.AddAsync(Wishlist);
            }

            var productExists = await productRepository.GetByIdAsync(productId);
            if (productExists == null)
            {
                throw new Exception("Product does not exist");
            }

            var itemExists = Wishlist.WhishListItems!.Any(x => x.ProductId == productId);
            if (!itemExists)
            {
                await wishListItemRepository.AddAsync(new WhishListItem
                {
                    ProductId = productId,
                    WishlistId = Wishlist.Id
                });

            }
        }



        public async Task RemoveFromWishlistAsync(int userId, int productId)
        {
            var wishlist = await repo.GetWishlistByUserIdAsync(userId);

            if (wishlist == null)
            {
                throw new Exception("Wishlist does not exist");
            }

            var wishlistItem = wishlist.WhishListItems.FirstOrDefault(x => x.ProductId == productId);
            if (wishlistItem == null)
            {
                throw new Exception("Item does not exist in wishlist");
            }
            await wishListItemRepository.DeleteAsync(wishlistItem);
        }
    }
}
