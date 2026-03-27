namespace Categories.BLL.Models;

public class LoginResultDto
{
    public string Message { get; set; } = "";
    public UserDto User { get; set; } = new();
}
