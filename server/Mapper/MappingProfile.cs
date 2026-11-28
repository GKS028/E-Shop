using System.ComponentModel;
using AutoMapper;
using System.IO;
using JWT_Auth.Entities;
using server.Dto;
using server.Entities;

namespace server.Mapper
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<User, UserDto>();
            CreateMap<Image, ImageDtoRes>();
            // DTO -> Entity mappings
            CreateMap<CreateProductReq, Product>()
                .ForMember(dest => dest.Thumbnail, opt => opt.Ignore())
                .ForMember(dest => dest.Category, opt => opt.Ignore())
                .ForMember(dest => dest.Brand, opt => opt.Ignore());

            CreateMap<CreateBrandReq, Brand>()
                .ForMember(dest => dest.Image, opt => opt.Ignore());

            CreateMap<CreateCategoryReq, Category>()
                .ForMember(dest => dest.Image, opt => opt.Ignore());

            // Keep reverse mappings if needed elsewhere
            CreateMap<Product, CreateProductReq>().ForMember(x => x.Thumbnail, opt => opt.Ignore());
            CreateMap<Brand, CreateBrandReq>().ForMember(x => x.Image, opt => opt.Ignore());
            CreateMap<Category, CreateCategoryReq>().ForMember(x => x.Image, opt => opt.Ignore());

            CreateMap<WhishListItem, WishListItemResDto>();
            CreateMap<Product, ProductResDto>()
                .ForMember(dest => dest.ThumbnailUrl, opt => opt.MapFrom(src => src.Thumbnail != null ? Path.Combine("image", src.Thumbnail.ImageUrl) : null));

            CreateMap<Category, CategoryResDto>();
            CreateMap<Brand, BrandResDto>();
        }
    }
}