using AutoMapper;
using AutoMapper;
using JWT_Auth.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Authorization.Infrastructure;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using server.Dto;
using server.Interface.Services;


namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles="ADMIN,USER")]
    public class WishListController : ControllerBase
    {
        private readonly IWhishListService _whishListService;
        private readonly IMapper mapper;

        public WishListController(IWhishListService whishListService, IMapper mapper)
        {
            _whishListService = whishListService;
            this.mapper = mapper;
        }

        [HttpGet]

        public async Task<ActionResult<IEnumerable<WishListItemResDto>>> GetWishlist()
        {

            if(!Int32.TryParse(User.FindFirst("UserId")?.Value, out int userId))
            {
                return Unauthorized();
            }

            var wishlist = await _whishListService.GetWishlistIncludeProductAsync(userId);
            if (wishlist == null)
            {
                // A user who has not added anything yet simply has an empty wishlist.
                return Ok(new List<WishListItemResDto>());
            }
            var wishlistRes = mapper.Map<IEnumerable<WishListItemResDto>>(wishlist.WhishListItems);
            return Ok(wishlistRes);
        }

        [HttpGet("Add/{productId}")]
        public async Task<ActionResult<ResponseDto>> AddToWishlist(int productId)
        {
            if (!Int32.TryParse(User.FindFirst("UserId")?.Value, out int userId))
            {
                return Unauthorized();
            }
            ResponseDto response = new ResponseDto();
            await _whishListService.AddToWishlistAsync(userId,productId);
            response.Message = "Product added to wishlist";
            response.IsSuccessed = true;
            return Ok(response);
        }

        [HttpDelete("Remove/{productId}")]
        public async Task<ActionResult<ResponseDto>> RemoveFromWishlist(     int productId)
        {
            if (!Int32.TryParse(User.FindFirst("UserId")?.Value, out int userId))
            {
                return Unauthorized();
            }
            ResponseDto response = new ResponseDto();
            await _whishListService.RemoveFromWishlistAsync(userId, productId);
            response.Message = "Product removed from wishlist";
            response.IsSuccessed = true;
            return Ok(response);
        }
    }
}
