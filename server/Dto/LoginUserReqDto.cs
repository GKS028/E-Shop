using server.Dto;

namespace JWT_Auth.Dto
{
    public class LoginUserReqDto
    {
        public string Email { get; set; }
        public string Password { get; set; } 
    }

    public class LoginUserResDto
    {
        public string AccessToken { get; set; }

        public string RefreshToken { get; set; } = string.Empty;

        public UserDto? UserData { get; set; }
       
    }

    public class RefreshTokenReqDto
    {
        public string? AccessToken { get; set; }

        public string? RefreshToken { get; set; }
    }

}
