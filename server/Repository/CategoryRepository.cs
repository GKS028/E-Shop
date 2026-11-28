using JWT_Auth.Data;
using Microsoft.EntityFrameworkCore;
using server.Entities;
using server.Interface.Repository;

namespace server.Repository
{
    public class CategoryRepository: GenericRepository<Category>, ICategoryRepository
    {
        private readonly DataContext _dataContext;

        public CategoryRepository(DataContext dataContext) : base(dataContext)
        {
            this._dataContext = dataContext;
        }

        public async Task<IEnumerable<Category>> GetAllIncludingImage()
        {
            return await _dataContext.Categories.Include(b => b.Image).ToListAsync();
        }
    }
}
