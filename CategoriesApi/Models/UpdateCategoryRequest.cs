using System.ComponentModel.DataAnnotations;
using System.Text.RegularExpressions;

namespace CategoriesApi.Models;

public class UpdateCategoryRequest : IValidatableObject
{
    [Required(ErrorMessage = "Name is required.")]
    [StringLength(40, MinimumLength = 2, ErrorMessage = "Name must be between 2 and 40 characters.")]
    public string Name { get; set; } = "";

    [StringLength(200, ErrorMessage = "ImageUrl must be shorter than 200 characters.")]
    public string? ImageUrl { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (!string.IsNullOrWhiteSpace(ImageUrl) &&
            !Regex.IsMatch(ImageUrl, @"^(https?:\/\/.+|\/.+)$"))
        {
            yield return new ValidationResult(
                "ImageUrl must be an absolute URL or start with /.",
                [nameof(ImageUrl)]);
        }
    }
}
