using JWT_Auth.Data;
using JWT_Auth.Entities;

namespace server.Interface.Repository
{
    
    public interface IUserRepository
    {

        Task<User?> GetUserByEmail(string email);

        Task<bool> AddUser(User user);

        Task<List<User>> GetUsers();
    }
}
