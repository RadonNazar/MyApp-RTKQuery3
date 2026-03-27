using System.Text.Json;
using Categories.BLL.Models;
using Categories.BLL.Services;
using CategoriesApi.Models;
using SixLabors.ImageSharp;
using SixLabors.ImageSharp.Formats.Webp;
using SixLabors.ImageSharp.Processing;

namespace CategoriesApi.Services;

public static class UserSeedService
{
    public static async Task SeedAsync(IWebHostEnvironment environment)
    {
        var contentRoot = environment.ContentRootPath;
        var jsonPath = Path.Combine(contentRoot, "SeedData", "users.json");
        var sourceImagesPath = Path.Combine(contentRoot, "SeedData", "source-images");
        var outputImagesPath = Path.Combine(environment.WebRootPath, "images", "users");

        if (!File.Exists(jsonPath))
        {
            return;
        }

        Directory.CreateDirectory(outputImagesPath);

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

            if (!File.Exists(sourceImagePath))
            {
                throw new FileNotFoundException($"Seed image was not found: {sourceImagePath}");
            }

            var outputFileName = $"user-{user.Id}.webp";
            var outputFilePath = Path.Combine(outputImagesPath, outputFileName);

            await using (var sourceStream = File.OpenRead(sourceImagePath))
            using (var image = await Image.LoadAsync(sourceStream))
            {
                image.Mutate(context => context
                    .AutoOrient()
                    .Resize(new ResizeOptions
                    {
                        Mode = ResizeMode.Max,
                        Size = new Size(640, 640),
                    }));

                await image.SaveAsWebpAsync(outputFilePath, new WebpEncoder
                {
                    Quality = 75,
                });
            }

            optimizedUsers.Add(new SeedUserDto
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                Password = user.Password,
                ImageUrl = $"/images/users/{outputFileName}",
            });
        }

        var userService = new UserService();
        userService.ReplaceUsers(optimizedUsers);
    }
}
