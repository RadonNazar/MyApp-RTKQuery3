using Microsoft.AspNetCore.Mvc;
using Categories.BLL.Models;
using Categories.BLL.Services;
using CategoriesApi.Models;
using CategoriesApi.Services;

namespace CategoriesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserService _service;
    private readonly IWebHostEnvironment _environment;

    public AuthController(IWebHostEnvironment environment)
    {
        _service = new UserService();
        _environment = environment;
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

    [HttpPost("register")]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> Register([FromForm] RegisterRequest request)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        if (_service.EmailExists(request.Email))
        {
            return Conflict(new
            {
                message = "Користувач з таким email уже існує.",
            });
        }

        if (request.Photo is null)
        {
            return BadRequest(new
            {
                message = "Оберіть фото користувача.",
            });
        }

        string imageUrl;

        try
        {
            imageUrl = await UserImageService.SaveUploadedPhotoAsync(
                request.Photo,
                _environment.WebRootPath);
        }
        catch (InvalidOperationException error)
        {
            return BadRequest(new
            {
                message = error.Message,
            });
        }

        try
        {
            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var result = _service.Register(new RegisterUserDto
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                Email = request.Email,
                Password = request.Password,
                ImageUrl = imageUrl,
            }, baseUrl);

            return StatusCode(StatusCodes.Status201Created, result);
        }
        catch (InvalidOperationException error)
        {
            return Conflict(new
            {
                message = error.Message,
            });
        }
    }
}
