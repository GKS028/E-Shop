namespace JWT_Auth.Dto
{
    public class ResponseDto
    {
        public string Message { get; set; } = "Sucess";

        public bool IsSuccessed { get; set; } = true;
        public object? Data { get; set; } = null;
    }
}
