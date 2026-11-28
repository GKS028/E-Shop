using JWT_Auth.Data;
using Microsoft.EntityFrameworkCore;
using server.Dto;
using server.Entities;
using server.Interface.Repository;

namespace server.Repository
{
    public class ProductRepository : GenericRepository<Product>, IProductRepository
    {
        private readonly DataContext _context;

        public ProductRepository(DataContext context) : base(context)
        {
            _context = context;
        }

        public async Task<ProductPagination> GetAllIncludingChildEntities(CatalogSpec inData)
        {

            IQueryable<Product> productquery = _context.Products
                .Include(p=>p.Category)
                .Include(p=>p.Brand)
                .Include(p => p.Thumbnail)
                .AsQueryable();


            if(!string.IsNullOrEmpty(inData.Search))
            {
                productquery = productquery.Where(p => p.Name.Contains(inData.Search));
            }

            if(inData.MinPrice.HasValue)
            {
                productquery = productquery.Where(p => p.OriginalPrice >= inData.MinPrice);
            }

            if (inData.MaxPrice.HasValue)
            {
                productquery = productquery.Where(p => p.OriginalPrice <= inData.MaxPrice);
            }

            if(inData.InStock.HasValue)
            {
                if(inData.InStock==true)
                {
                    productquery = productquery.Where(p => p.StockQuantity > 0);
                }
                else
                {
                    productquery = productquery.Where(p => p.StockQuantity == 0);
                }
               
            }

            if(inData.CategoryId!=null && inData.CategoryId.Length>0)
            {
                productquery = productquery.Where(p => inData.CategoryId.Contains(p.CategoryId));
            }
            if (inData.BrandId != null && inData.BrandId.Length > 0)

            {
                productquery = productquery.Where(p => inData.BrandId.Contains(p.BrandId));
            }

             if(!string.IsNullOrEmpty(inData.Sort))
            {
               // if (inData.Sort.ToLower() == "price")
               // {
               //     if (inData.Sort.ToLower() == "desc")
               //     {
               //         productquery = productquery.OrderByDescending(p => p.OriginalPrice);
               //     }
               //     else
               //     {
               //         productquery = productquery.OrderBy(p => p.OriginalPrice);
               //     }
               // }
                
               //if(inData.Sort.ToLower() == "name")
               // {
               //     if (inData.Sort.ToLower() == "desc")
               //     {
               //         productquery = productquery.OrderByDescending(p => p.Name);
               //     }
               //     else
               //     {
               //         productquery = productquery.OrderBy(p => p.Name);
               //     }
               // }

                if(inData.Sort.ToLower()=="price_htl")
                {
                    productquery=productquery.OrderByDescending(p=>p.OriginalPrice);
                }

                if (inData.Sort.ToLower() == "price_lth")
                {
                    productquery = productquery.OrderBy(p => p.OriginalPrice);
                }

                if (inData.Sort.ToLower() == "featured")
                {
                    productquery = productquery.OrderByDescending(p => p.IsFeatured);
                }

                if (inData.Sort.ToLower() == "rating")
                {
                    productquery = productquery.OrderBy(p => p.AverageRating);
                }

                if (inData.Sort.ToLower() == "newest" )
                    
                {
                    productquery = productquery.OrderByDescending(p => p.CreatedDate);
                }


            }

            // ensure valid paging values
            var pageIndex = inData.PageIndex < 1 ? 1 : inData.PageIndex;
            var pageSize = inData.PageSize < 1 ? 10 : inData.PageSize;

            // get total count from the filtered query and compute min/max from the same query
            var totalCount = await productquery.CountAsync();
            decimal? minPrice = null;
            decimal? maxPrice = null;
            if (totalCount > 0)
            {
                minPrice = await productquery.MinAsync(p => p.OriginalPrice);
                maxPrice = await productquery.MaxAsync(p => p.OriginalPrice);
            }

            return new ProductPagination()
            {
                PageIndex = pageIndex,
                PageSize = pageSize,
                Count = totalCount,
                Data = await productquery.Skip((pageIndex - 1) * pageSize)
                                         .Take(pageSize)
                                         .ToListAsync(),
                MinPrice = minPrice,
                MaxPrice = maxPrice,
            };

            //return await productquery.Skip((inData.pageIndex - 1) * inData.pageSize)
            //                         .Take(inData.pageSize)
            //                         .ToListAsync();

        }
    }
}
