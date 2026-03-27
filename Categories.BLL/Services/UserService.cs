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
