using System.ComponentModel.DataAnnotations;

using System.ComponentModel.DataAnnotations;

namespace JWT_Auth.Entities
{
    public class User
    {
        [Key]
        public int UserId { get; set; }

        [Required]
        public string Username { get; set; }

        [Required]
        public string Password { get; set; }

        [Required]
        public string Email { get; set; }

        public string Address { get; set; } = string.Empty;
    }
}
