using Microsoft.AspNetCore.Mvc;
using Categories.BLL.Models;
using Categories.BLL.Services;

namespace CategoriesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly UserService _service;

    public UsersController()
    {
        _service = new UserService();
    }

    [HttpGet]
    public ActionResult<List<UserDto>> Get()
    {
        var baseUrl = $"{Request.Scheme}://{Request.Host}";
        var users = _service.GetUsers(baseUrl);

        return Ok(users);
    }
}
