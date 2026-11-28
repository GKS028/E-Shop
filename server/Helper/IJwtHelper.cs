using JWT_Auth.Entities;

namespace JWT_Auth.Helper
{
    public interface IJwtHelper
    {
        string GenerateToken(User user);

        string GenerateRefreshToken(User user);

        string? GetEmailFromRefreshToken(string? refreshToken);
    }
}
