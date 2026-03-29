using System.Text.Json;
using Categories.BLL.Models;
using Categories.BLL.Services;
using CategoriesApi.Models;

namespace CategoriesApi.Services;

public static class UserSeedService
{
    public static async Task SeedAsync(IWebHostEnvironment environment)
    {
        var contentRoot = environment.ContentRootPath;
        var jsonPath = Path.Combine(contentRoot, "SeedData", "users.json");
        var sourceImagesPath = Path.Combine(contentRoot, "SeedData", "source-images");

        if (!File.Exists(jsonPath))
        {
            return;
        }

        await using var jsonStream = File.OpenRead(jsonPath);
        var seedUsers = await JsonSerializer.DeserializeAsync<List<UserSeedRecord>>(
            jsonStream,
            new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
            }) ?? [];

        var optimizedUsers = new List<SeedUserDto>();

        foreach (var user in seedUsers)
        {
            var sourceImagePath = Path.Combine(sourceImagesPath, user.SourceImage);
            var outputFileName = $"user-{user.Id}.webp";

            optimizedUsers.Add(new SeedUserDto
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                Password = user.Password,
                ImageUrl = await UserImageService.SaveSeedPhotoAsync(
                    sourceImagePath,
                    environment.WebRootPath,
                    outputFileName),
            });
        }

        var userService = new UserService();
        userService.ReplaceUsers(optimizedUsers);
    }
}
