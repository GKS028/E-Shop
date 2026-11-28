using AutoMapper;
using server.Dto;
using server.Entities;
using server.Interface.Repository;
using server.Interface.Services;

namespace server.Services
{
    public class CatalogService:ICatalogService
    {
        private readonly IProductRepository _productRepository;
        private readonly IBrandRepository _brandRepository;
        private readonly ICategoryRepository _categoryRepository;
        private readonly IImageService _imageService;
        private readonly IMapper _mapper;
        public CatalogService(IProductRepository productRepository,IBrandRepository brandRepository, ICategoryRepository categoryRepository,IImageService imageService,IMapper mapper)
        {
           this._brandRepository= brandRepository;
              this._categoryRepository= categoryRepository;
              this._productRepository= productRepository;
                this._imageService = imageService;
            this._mapper = mapper;
        }

        public async Task<Product> CreateProduct(CreateProductReq inData)
        {
                Category? category =await  this._categoryRepository.GetByIdAsync(inData.CategoryId);

                Brand? brand = await this._brandRepository.GetByIdAsync(inData.BrandId);

            if (category == null)
            {
                throw new Exception($" Invalid Category Id{inData.CategoryId}");
            };
            if(brand == null)
            {
                throw new Exception($" Invalid Brand Id{inData.BrandId}");
            }

            Image? image = await this._imageService.SaveImageAsync(inData.Thumbnail);

            Product newProduct = _mapper.Map<Product>(inData);

            newProduct.Thumbnail = image;
            if (image != null)
            {
                newProduct.ThumbnailId = image.Id;
            }
            newProduct.Category = category;
            newProduct.Brand = brand;

            // Ensure InStock is populated for DB (non-nullable column)
            newProduct.InStock = newProduct.StockQuantity > 0;

            return await this._productRepository.AddAsync(newProduct);
        }

        public async Task<Brand> CreateBrand(CreateBrandReq inData)
        {
            Image? image = await this._imageService.SaveImageAsync(inData.Image);
            Brand brand = _mapper.Map<Brand>(inData);
            brand.Image = image;

            if (image != null)
            {
                brand.ImageId = image.Id;
                brand.ImageUrl = image.ImageUrl;
            }
            else
            {
                // Ensure non-null ImageUrl column is populated
                brand.ImageUrl = string.Empty;
            }

            return await this._brandRepository.AddAsync(brand);
        }

        public async Task<Category>CreateCategory(CreateCategoryReq inData)
        {
            Image? image = await this._imageService.SaveImageAsync(inData.Image);

            Category category = _mapper.Map<Category>(inData);
            category.Image = image;

            if (image != null)
            {
                category.ImageId = image.Id;
                category.ImageUrl = image.ImageUrl;
            }
            else
            {
                category.ImageUrl = string.Empty;
            }

            return await this._categoryRepository.AddAsync(category);
        }

        public async Task DeleteBrand(int brandId)
        {
           Brand? brand = await this._brandRepository.GetByIdAsync(brandId);
            if(brand == null)
            {
                throw new Exception($"Invalid Brand Id {brandId}");
            }
            int? imageId = brand.ImageId;
            await _brandRepository.DeleteAsync(brand);

            if (imageId.HasValue)
            {
                await _imageService.DeleteImageAsync(imageId.Value);
            }
        }

        public async Task DeleteCategory(int categoryId)
        {
            Category? category = await this._categoryRepository.GetByIdAsync(categoryId);
            if (category == null)
            {
                throw new Exception($"Invalid Category Id {categoryId}");
            }
            int? imageId = category.ImageId;
            await _categoryRepository.DeleteAsync(category);

            if (imageId.HasValue)
            {
                await _imageService.DeleteImageAsync(imageId.Value);
            }
        }

        public async Task DeleteProduct(int productId)
        {
            Product? product = await this._productRepository.GetByIdAsync(productId);
            if (product == null)
            {
                throw new Exception($"Invalid Product Id {productId}");
            }
            if (product.ThumbnailId.HasValue)
            {
                await _imageService.DeleteImageAsync(product.ThumbnailId.Value);
            }
            await _productRepository.DeleteAsync(product);
        }

        public Task<IEnumerable<Brand>>GetAllBrands()
        {
            return _brandRepository.GetAllIncludingImage();
        }

        public Task<IEnumerable<Category>> GetAllCategories()
        {
            return _categoryRepository.GetAllIncludingImage();
        }

        public Task<ProductPagination> GetAllProducts(CatalogSpec inData)
        {
            return _productRepository.GetAllIncludingChildEntities(inData);
        }
    }
}
