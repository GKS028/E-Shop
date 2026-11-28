using System.Threading.Tasks;
using server.Dto;
using server.Entities;

namespace server.Interface.Repository
{
    public interface IProductRepository:IGenericRepository<Product>
    {
        Task<ProductPagination> GetAllIncludingChildEntities(CatalogSpec inData);
    }
}
