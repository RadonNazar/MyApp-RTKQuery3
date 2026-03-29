using Categories.DAL.Models;

namespace Categories.DAL.Repositories;

public class UserRepository
{
    private static List<User> Users { get; set; } = [];

    public List<User> GetUsers()
    {
        return Users
            .Select(Clone)
            .ToList();
    }

    public void ReplaceUsers(IEnumerable<User> users)
    {
        Users = users
            .Select(Clone)
            .ToList();
    }

    public User? GetByEmail(string email)
    {
        var user = Users.FirstOrDefault(item =>
            item.Email.Equals(email, StringComparison.OrdinalIgnoreCase));

        return user is null ? null : Clone(user);
    }

    public bool EmailExists(string email)
    {
        return Users.Any(item =>
            item.Email.Equals(email, StringComparison.OrdinalIgnoreCase));
    }

    public User Add(User user)
    {
        var createdUser = Clone(user);
        createdUser.Id = user.Id > 0
            ? user.Id
            : (Users.Count == 0 ? 1 : Users.Max(item => item.Id) + 1);

        Users.Add(Clone(createdUser));

        return createdUser;
    }

    private static User Clone(User user)
    {
        return new User
        {
            Id = user.Id,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            Password = user.Password,
            ImageUrl = user.ImageUrl,
        };
    }
}
