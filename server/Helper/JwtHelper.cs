using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using JWT_Auth.Entities;
using Microsoft.IdentityModel.Tokens;

namespace JWT_Auth.Helper
{
    public class JwtHelper : IJwtHelper
    {
        private const string RefreshTokenType = "refresh";

        private readonly IConfiguration _configuration;

        public JwtHelper(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        private SymmetricSecurityKey GetSecurityKey()
        {
            return new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"] ??
                throw new Exception("Jwt key is missing")));
        }

        // Refresh tokens use a different audience so they can never be accepted as an access token by the API.
        private string RefreshAudience => $"{_configuration["Jwt:Audience"]}.refresh";

        public string GenerateToken(User user)
        {
            var credentials = new SigningCredentials(GetSecurityKey(), SecurityAlgorithms.HmacSha512);

            List<Claim> claims = new List<Claim>
            {
                new Claim(JwtRegisteredClaimNames.Jti,Guid.NewGuid().ToString()),
                new Claim(JwtRegisteredClaimNames.Sid,user.UserId.ToString()),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim("UserId", user.UserId.ToString()),
                new Claim(ClaimTypes.Role, "USER"),
                new Claim("Date",DateTime.Now.ToString()),
            };

            // FIX: the claims were built but never passed to the token, and the audience was set to the
            // issuer, which did not match Jwt:Audience used by the validation in Program.cs.
            var token = new JwtSecurityToken(
                _configuration["Jwt:Issuer"],
                _configuration["Jwt:Audience"],
                claims,
                notBefore: DateTime.Now,
                expires: DateTime.Now.AddMinutes(20),
                signingCredentials: credentials);
            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        public string GenerateRefreshToken(User user)
        {
            var credentials = new SigningCredentials(GetSecurityKey(), SecurityAlgorithms.HmacSha512);

            List<Claim> claims = new List<Claim>
            {
                new Claim(JwtRegisteredClaimNames.Jti,Guid.NewGuid().ToString()),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim("UserId", user.UserId.ToString()),
                new Claim("token_type", RefreshTokenType),
            };

            var token = new JwtSecurityToken(
                _configuration["Jwt:Issuer"],
                RefreshAudience,
                claims,
                notBefore: DateTime.Now,
                expires: DateTime.Now.AddDays(7),
                signingCredentials: credentials);
            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        public string? GetEmailFromRefreshToken(string? refreshToken)
        {
            if (string.IsNullOrWhiteSpace(refreshToken))
            {
                return null;
            }

            var parameters = new TokenValidationParameters
            {
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = GetSecurityKey(),
                ValidateIssuer = true,
                ValidIssuer = _configuration["Jwt:Issuer"],
                ValidateAudience = true,
                ValidAudience = RefreshAudience,
                RequireExpirationTime = true,
                ValidateLifetime = true,
            };

            try
            {
                new JwtSecurityTokenHandler().ValidateToken(refreshToken, parameters, out SecurityToken validatedToken);
                var jwt = (JwtSecurityToken)validatedToken;

                if (jwt.Claims.FirstOrDefault(c => c.Type == "token_type")?.Value != RefreshTokenType)
                {
                    return null;
                }

                return jwt.Claims.FirstOrDefault(c => c.Type == JwtRegisteredClaimNames.Email)?.Value;
            }
            catch
            {
                return null;
            }
        }
    }
}
