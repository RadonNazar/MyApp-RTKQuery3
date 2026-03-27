using Categories.BLL.Models;
using Categories.DAL.Models;
using Categories.DAL.Repositories;

namespace Categories.BLL.Services;

public class UserService
{
    private readonly UserRepository _repository = new();

    public void ReplaceUsers(IEnumerable<SeedUserDto> users)
    {
        _repository.ReplaceUsers(users.Select(user => new User
        {
            Id = user.Id,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            Password = user.Password,
            ImageUrl = user.ImageUrl,
        }));
    }

    public List<UserDto> GetUsers(string baseUrl)
    {
        return _repository
            .GetUsers()
            .Select(user => new UserDto
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                ImageUrl = BuildImageUrl(user.ImageUrl, baseUrl),
            })
            .ToList();
    }

    public LoginResultDto? Login(string email, string password, string baseUrl)
    {
        var normalizedEmail = email.Trim().ToLowerInvariant();
        var normalizedPassword = password.Trim();

        var user = _repository
            .GetUsers()
            .FirstOrDefault(item =>
                item.Email.Equals(normalizedEmail, StringComparison.OrdinalIgnoreCase) &&
                item.Password == normalizedPassword);

        if (user is null)
        {
            return null;
        }

        return new LoginResultDto
        {
            Message = "Вхід виконано успішно.",
            User = new UserDto
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                ImageUrl = BuildImageUrl(user.ImageUrl, baseUrl),
            },
        };
    }

    private static string BuildImageUrl(string imageUrl, string baseUrl)
    {
        if (Uri.TryCreate(imageUrl, UriKind.Absolute, out _))
        {
            return imageUrl;
        }

        if (imageUrl.StartsWith('/'))
        {
            return $"{baseUrl}{imageUrl}";
        }

        return $"{baseUrl}/{imageUrl.TrimStart('/')}";
    }
}
