using JWT_Auth.Data;
using JWT_Auth.Entities;
using Microsoft.EntityFrameworkCore;
using server.Interface.Repository;

namespace JWT_Auth.Repository
{
    public class UserRepository : IUserRepository
    {
        private readonly DataContext _context;

        public UserRepository(DataContext context)
        {
            this._context = context;
        }

        public async Task<bool> AddUser(User user)
        {
          await this._context.users.AddAsync(user);
           return  await this._context.SaveChangesAsync()>0 ? true:false;
           

        }

        public async Task<User?> GetUserByEmail(string email)
        {
            return await this._context.users.Where(u => u.Email == email).SingleOrDefaultAsync();    
        }

        public async Task<List<User>> GetUsers()
        {
            return await this._context.users.ToListAsync();
        }
    }
}
