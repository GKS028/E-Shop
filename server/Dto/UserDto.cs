using System.Text.Json.Serialization;

namespace server.Dto
{
    public class UserDto
    {
        public int UserId { get; set; }

        // The Angular client reads "userName" (camelCase of UserName), so keep that JSON name.
        [JsonPropertyName("userName")]
        public string Username { get; set; }
        public string Email { get; set; }
        public string Address { get; set; }

        public string Role { get; set; } = "USER";
    }
}
