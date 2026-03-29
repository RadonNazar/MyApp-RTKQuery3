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

    public bool EmailExists(string email)
    {
        return _repository.EmailExists(email.Trim().ToLowerInvariant());
    }

    public AuthResultDto? Login(string email, string password, string baseUrl)
    {
        var normalizedEmail = email.Trim().ToLowerInvariant();
        var normalizedPassword = password.Trim();

        var user = _repository.GetByEmail(normalizedEmail);

        if (user is null || user.Password != normalizedPassword)
        {
            return null;
        }

        return BuildAuthResult(user, baseUrl, "Вхід виконано успішно.");
    }

    public AuthResultDto Register(RegisterUserDto request, string baseUrl)
    {
        var normalizedEmail = request.Email.Trim().ToLowerInvariant();

        if (_repository.EmailExists(normalizedEmail))
        {
            throw new InvalidOperationException("Користувач з таким email уже існує.");
        }

        var createdUser = _repository.Add(new User
        {
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = normalizedEmail,
            Password = request.Password.Trim(),
            ImageUrl = request.ImageUrl,
        });

        return BuildAuthResult(createdUser, baseUrl, "Реєстрацію завершено успішно.");
    }

    private static AuthResultDto BuildAuthResult(User user, string baseUrl, string message)
    {
        return new AuthResultDto
        {
            Message = message,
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
