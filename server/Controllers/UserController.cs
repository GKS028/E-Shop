using JWT_Auth.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using server.Interface.Repository;

namespace JWT_Auth.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserRepository userRepository;

        public UserController(IUserRepository userRepository)
        {
            this.userRepository = userRepository;
        }
        [HttpGet]
        [Route("getAll")]
        [Authorize]
        public async Task<ActionResult<ResponseDto>>GetAll()
        {
            ResponseDto responseDto = new ResponseDto();
            responseDto.Data = await this.userRepository.GetUsers();
            return Ok(responseDto);
        }
    }
}
