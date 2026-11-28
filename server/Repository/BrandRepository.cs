using JWT_Auth.Data;
using Microsoft.EntityFrameworkCore;
using server.Entities;
using server.Interface.Repository;

namespace server.Repository
{
    public class BrandRepository:GenericRepository<Brand>, IBrandRepository
    {
        private readonly DataContext _dataContext;
        public BrandRepository(DataContext dataContext) : base(dataContext)
        {
            this._dataContext = dataContext;
        }

        

        public async Task<IEnumerable<Brand>> GetAllIncludingImage()
        {
            return await _dataContext.Brands.Include(b => b.Image).ToListAsync();
        }
    }
}
