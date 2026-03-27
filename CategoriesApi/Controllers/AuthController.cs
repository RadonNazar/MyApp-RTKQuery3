using Microsoft.AspNetCore.Mvc;
using Categories.BLL.Services;
using CategoriesApi.Models;

namespace CategoriesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserService _service;

    public AuthController()
    {
        _service = new UserService();
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        var baseUrl = $"{Request.Scheme}://{Request.Host}";
        var result = _service.Login(request.Email, request.Password, baseUrl);

        if (result is null)
        {
            return Unauthorized(new
            {
                message = "Невірний email або пароль.",
            });
        }

        return Ok(result);
    }
}
