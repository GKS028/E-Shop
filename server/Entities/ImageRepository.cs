using JWT_Auth.Data;
using server.Interface.Repository;
using server.Repository;

namespace server.Entities
{
    public class ImageRepository:GenericRepository<Image>,IImageRepository

    {
        private readonly DataContext _context;

        public ImageRepository(DataContext context) : base(context)
        {
            _context = context;
        }

    }
}
