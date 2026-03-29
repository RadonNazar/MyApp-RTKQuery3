using SixLabors.ImageSharp;
using SixLabors.ImageSharp.Formats.Webp;
using SixLabors.ImageSharp.Processing;

namespace CategoriesApi.Services;

public static class UserImageService
{
    public static async Task<string> SaveSeedPhotoAsync(
        string sourceImagePath,
        string webRootPath,
        string outputFileName)
    {
        if (!File.Exists(sourceImagePath))
        {
            throw new FileNotFoundException($"Seed image was not found: {sourceImagePath}");
        }

        var outputDirectory = EnsureOutputDirectory(webRootPath);
        var outputFilePath = Path.Combine(outputDirectory, outputFileName);

        await using var sourceStream = File.OpenRead(sourceImagePath);
        await OptimizeToWebpAsync(sourceStream, outputFilePath);

        return $"/images/users/{outputFileName}";
    }

    public static async Task<string> SaveUploadedPhotoAsync(IFormFile photo, string webRootPath)
    {
        if (photo.Length == 0)
        {
            throw new InvalidOperationException("Оберіть коректний файл з фото.");
        }

        var outputDirectory = EnsureOutputDirectory(webRootPath);
        var outputFileName = $"user-{Guid.NewGuid():N}.webp";
        var outputFilePath = Path.Combine(outputDirectory, outputFileName);

        try
        {
            await using var photoStream = photo.OpenReadStream();
            await OptimizeToWebpAsync(photoStream, outputFilePath);
        }
        catch (UnknownImageFormatException)
        {
            throw new InvalidOperationException("Фото користувача має бути зображенням.");
        }

        return $"/images/users/{outputFileName}";
    }

    private static async Task OptimizeToWebpAsync(Stream sourceStream, string outputFilePath)
    {
        using var image = await Image.LoadAsync(sourceStream);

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

    private static string EnsureOutputDirectory(string webRootPath)
    {
        var resolvedWebRootPath = string.IsNullOrWhiteSpace(webRootPath)
            ? Path.Combine(Directory.GetCurrentDirectory(), "wwwroot")
            : webRootPath;

        var outputDirectory = Path.Combine(resolvedWebRootPath, "images", "users");
        Directory.CreateDirectory(outputDirectory);

        return outputDirectory;
    }
}
