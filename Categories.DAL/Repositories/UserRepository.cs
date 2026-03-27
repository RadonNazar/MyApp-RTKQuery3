using Categories.DAL.Models;

namespace Categories.DAL.Repositories;

public class UserRepository
{
    private static List<User> Users { get; set; } = [];

    public List<User> GetUsers()
    {
        return Users
            .Select(user => new User
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                Password = user.Password,
                ImageUrl = user.ImageUrl,
            })
            .ToList();
    }

    public void ReplaceUsers(IEnumerable<User> users)
    {
        Users = users
            .Select(user => new User
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                Password = user.Password,
                ImageUrl = user.ImageUrl,
            })
            .ToList();
    }
}
