using AutoMapper;
using JWT_Auth.Dto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using server.Dto;
using server.Entities;
using server.Interface.Repository;
using server.Interface.Services;
using server.Repository;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CatalogController : ControllerBase
    {
        private readonly ICatalogService _catalogService;
        private readonly IMapper mapper;
        public CatalogController(ICatalogService catalogService,IMapper mapper)
        {
            this._catalogService = catalogService;
            this.mapper = mapper;
        }

        [HttpPost]
        [Route("product/getall")]
        public async Task<ActionResult<Pagination<ResponseDto>>> GetAllProducts(CatalogSpec req)
        {

            ResponseDto response = new ResponseDto();
            ProductPagination res= await _catalogService.GetAllProducts(req);
            response.Data = new ProductPaginationRes()
            {
                PageIndex=res.PageIndex,
                PageSize=res.PageSize,
                Data=mapper.Map<IReadOnlyList<ProductResDto>>(res.Data),
                Count=res.Count,
                MinPrice=res.MinPrice,
                MaxPrice=res.MaxPrice

            };
            return Ok(response);
        }

        //[HttpGet("{productId}")]
        //public async Task<ActionResult<IEnumerable<ResponseDto>>> GetProducts(int productId)
        //{

        //    ResponseDto response = new ResponseDto();
        //    Product products = await _productRepository.GetByIdAsync(productId);
        //    response.Data = products;
        //    return Ok(response);
        //}

        [HttpPost]
        [Route("product/create")]
        public async Task<ActionResult> CreateProducts(CreateProductReq newProduct)
        {

            Product product=  await _catalogService.CreateProduct(newProduct);

            return Ok(product);
        }

        //[HttpPost]
        //[Route("update")]
        //public async Task<ActionResult> UpdateProducts(Product product)
        //{

        //    await _productRepository.UpdateAsync(product);
        //    return Ok();
        //}

        [HttpDelete]
        [Route("product/delete/{productId}")]
        public async Task<ActionResult<ResponseDto>> DeleteProducts(int productId)
        {
            ResponseDto responseDto=new ResponseDto();
             await _catalogService.DeleteProduct(productId);
            return Ok();
        }

 #region category api

        [HttpGet]
        [Route("category/getall")]
        public async Task<ActionResult<IEnumerable<ResponseDto>>> GetAllCategories()
        {

            ResponseDto response = new ResponseDto();
            IEnumerable<Category> categories = await _catalogService.GetAllCategories();
            response.Data = mapper.Map<IEnumerable<CategoryResDto>>(categories);
            return Ok(response);
        }

        //[HttpGet("{productId}")]
        //public async Task<ActionResult<IEnumerable<ResponseDto>>> GetProducts(int productId)
        //{

        //    ResponseDto response = new ResponseDto();
        //    Product products = await _productRepository.GetByIdAsync(productId);
        //    response.Data = products;
        //    return Ok(response);
        //}

        [HttpPost]
        [Route("category/create")]
        public async Task<ActionResult> CreateCategory(CreateCategoryReq newCategory)
        {

            Category category = await _catalogService.CreateCategory(newCategory);
            ResponseDto response = new ResponseDto();
            response.Data = category;

            return Ok(response);
        }

        //[HttpPost]
        //[Route("update")]
        //public async Task<ActionResult> UpdateProducts(Product product)
        //{

        //    await _productRepository.UpdateAsync(product);
        //    return Ok();
        //}

        [HttpDelete]
        [Route("category/delete/{productId}")]
        public async Task<ActionResult<ResponseDto>> DeleteCategory(int categoryId)
        {
            ResponseDto responseDto = new ResponseDto();
            await _catalogService.DeleteCategory(categoryId);
            return Ok(responseDto);
        }
        #endregion


        #region Brand api

        [HttpGet]
        [Route("brand/getall")]
        public async Task<ActionResult<IEnumerable<ResponseDto>>> GetAllBrands()
        {

            ResponseDto response = new ResponseDto();
            IEnumerable<Brand> brand = await _catalogService.GetAllBrands();
             response.Data = mapper.Map<IEnumerable<BrandResDto>>(brand);
            return Ok(response);
        }

        //[HttpGet("{productId}")]
        //public async Task<ActionResult<IEnumerable<ResponseDto>>> GetProducts(int productId)
        //{

        //    ResponseDto response = new ResponseDto();
        //    Product products = await _productRepository.GetByIdAsync(productId);
        //    response.Data = products;
        //    return Ok(response);
        //}

        [HttpPost]
        [Route("brand/create")]
        public async Task<ActionResult> CreateBrand(CreateBrandReq newbrand)
        {

            Brand brand = await _catalogService.CreateBrand(newbrand);
            ResponseDto response = new ResponseDto();
            response.Data = brand;

            return Ok(response);
        }

        //[HttpPost]
        //[Route("update")]
        //public async Task<ActionResult> UpdateProducts(Product product)
        //{

        //    await _productRepository.UpdateAsync(product);
        //    return Ok();
        //}

        [HttpDelete]
        [Route("brand/delete/{productId}")]
        public async Task<ActionResult<ResponseDto>> DeleteBrand(int brandId)
        {
            ResponseDto responseDto = new ResponseDto();
            await _catalogService.DeleteBrand(brandId);
            return Ok(responseDto);
        }
        #endregion



    }
}
