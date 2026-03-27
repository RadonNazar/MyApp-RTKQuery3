namespace CategoriesApi.Models;

public class UserSeedRecord
{
    public int Id { get; set; }
    public string FirstName { get; set; } = "";
    public string LastName { get; set; } = "";
    public string Email { get; set; } = "";
    public string Password { get; set; } = "";
    public string SourceImage { get; set; } = "";
}
