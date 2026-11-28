using JWT_Auth.Data;
using server.Entities;
using server.Interface.Repository;

namespace server.Repository
{
    public class WhishListItemRepository:GenericRepository<WhishListItem>, IWhishListItemRepository
    {
        public WhishListItemRepository(DataContext context) : base(context)
        {
        }
    }
}
