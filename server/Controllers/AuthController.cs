using JWT_Auth.Dto;
using JWT_Auth.Entities;
using JWT_Auth.Helper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using server.Dto;
using server.Interface.Repository;

namespace JWT_Auth.Controllers
{
    [Route("api/auth")]
    [ApiController]
    [AllowAnonymous]
    public class AuthController : ControllerBase
    {
        private readonly IUserRepository userRepository;
        private readonly IJwtHelper helper;
        public AuthController(IUserRepository userRepository, IJwtHelper helper)
        {
            this.userRepository = userRepository;
            this.helper = helper;
        }

        [HttpPost]
        [Route("login")]
        public async Task<ActionResult<ResponseDto>> Login([FromBody] LoginUserReqDto req)
        {
            User? user = await this.userRepository.GetUserByEmail(req.Email);
            ResponseDto res = new ResponseDto();
            if (user == null)
            {
                res.IsSuccessed = false;
                res.Message = "Invalid Credentials!";
                return BadRequest(res);
            }

            if (!BCrypt.Net.BCrypt.Verify(req.Password, user.Password))
            {
                res.IsSuccessed = false;
                res.Message = "Invalid Credentials!";
                return BadRequest(res);
            }

            LoginUserResDto userDetail = new LoginUserResDto()
            {
                AccessToken = this.helper.GenerateToken(user),
                RefreshToken = this.helper.GenerateRefreshToken(user),
                UserData = new UserDto()
                {
                    UserId = user.UserId,
                    Username = user.Username,
                    Email = user.Email,
                    Address = user.Address,
                    Role = "USER"
                }
            };

            res.Data = userDetail;
            return Ok(res);
        }

        [HttpPost]
        [Route("refresh")]
        public async Task<ActionResult<ResponseDto>> Refresh([FromBody] RefreshTokenReqDto req)
        {
            ResponseDto res = new ResponseDto();

            string? email = this.helper.GetEmailFromRefreshToken(req.RefreshToken);
            User? user = email == null ? null : await this.userRepository.GetUserByEmail(email);
            if (user == null)
            {
                res.IsSuccessed = false;
                res.Message = "Invalid or expired refresh token!";
                return Ok(res);
            }

            res.Data = new LoginUserResDto()
            {
                AccessToken = this.helper.GenerateToken(user),
                RefreshToken = this.helper.GenerateRefreshToken(user),
                UserData = new UserDto()
                {
                    UserId = user.UserId,
                    Username = user.Username,
                    Email = user.Email,
                    Address = user.Address,
                    Role = "USER"
                }
            };
            return Ok(res);
        }

        // Tokens are stateless, so logging out only needs the client to discard them.
        [HttpGet]
        [Route("revoke")]
        public ActionResult<ResponseDto> Revoke()
        {
            ResponseDto res = new ResponseDto();
            res.Message = "Logged out";
            return Ok(res);
        }

        [HttpPost]
        [Route("register")]

        public async Task<ActionResult<ResponseDto>> Register([FromBody] RegisterUserReqDto req)
        {
            User? user = await this.userRepository.GetUserByEmail(req.Email);
            ResponseDto res = new ResponseDto();
            if (user != null)
            {
                res.IsSuccessed = false;
                res.Message = $"User with email {req.Email} already exists!";
                return BadRequest(res);
            }

            User newUser = new User()
            {
                Username = req.Username,
                Password = BCrypt.Net.BCrypt.HashPassword(req.Password),
                Email = req.Email,
                Address = req.Address
            };

            bool result = await this.userRepository.AddUser(newUser);
            if (!result)
            {
                res.IsSuccessed = false;
                res.Message = $"Internal server error!";
                return BadRequest(res);
            }
            res.Message = "User registered successfully";
            return Ok(res);
        }
    }
    }
