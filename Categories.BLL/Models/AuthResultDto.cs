namespace Categories.BLL.Models;

public class AuthResultDto
{
    public string Message { get; set; } = "";
    public UserDto User { get; set; } = new();
}
