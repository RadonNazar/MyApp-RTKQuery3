using System.ComponentModel.DataAnnotations;

namespace CategoriesApi.Models;

public class RegisterRequest
{
    [Required(ErrorMessage = "Вкажіть ім'я.")]
    [MinLength(2, ErrorMessage = "Ім'я має містити щонайменше 2 символи.")]
    [MaxLength(40, ErrorMessage = "Ім'я має містити не більше 40 символів.")]
    public string FirstName { get; set; } = "";

    [Required(ErrorMessage = "Вкажіть прізвище.")]
    [MinLength(2, ErrorMessage = "Прізвище має містити щонайменше 2 символи.")]
    [MaxLength(40, ErrorMessage = "Прізвище має містити не більше 40 символів.")]
    public string LastName { get; set; } = "";

    [Required(ErrorMessage = "Вкажіть email.")]
    [EmailAddress(ErrorMessage = "Введіть коректний email.")]
    public string Email { get; set; } = "";

    [Required(ErrorMessage = "Вкажіть пароль.")]
    [MinLength(6, ErrorMessage = "Пароль має містити щонайменше 6 символів.")]
    [MaxLength(64, ErrorMessage = "Пароль має містити не більше 64 символів.")]
    public string Password { get; set; } = "";

    [Required(ErrorMessage = "Підтвердіть пароль.")]
    [Compare(nameof(Password), ErrorMessage = "Паролі не збігаються.")]
    public string ConfirmPassword { get; set; } = "";

    [Required(ErrorMessage = "Оберіть фото користувача.")]
    public IFormFile? Photo { get; set; }
}
