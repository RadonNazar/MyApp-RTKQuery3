export type RegisterFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type RegisterFormField = keyof RegisterFormValues | 'photo';
export type RegisterFormErrors = Partial<Record<RegisterFormField, string>>;

export function validateFirstName(firstName: string) {
  const value = firstName.trim();

  if (!value) {
    return "Введіть ім'я.";
  }

  if (value.length < 2) {
    return "Ім'я має містити щонайменше 2 символи.";
  }

  if (value.length > 40) {
    return "Ім'я має містити не більше 40 символів.";
  }

  return '';
}

export function validateLastName(lastName: string) {
  const value = lastName.trim();

  if (!value) {
    return 'Введіть прізвище.';
  }

  if (value.length < 2) {
    return 'Прізвище має містити щонайменше 2 символи.';
  }

  if (value.length > 40) {
    return 'Прізвище має містити не більше 40 символів.';
  }

  return '';
}

export function validateEmail(email: string) {
  const value = email.trim();

  if (!value) {
    return 'Введіть email.';
  }

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (!isValidEmail) {
    return 'Введіть коректний email.';
  }

  return '';
}

export function validatePassword(password: string) {
  const value = password.trim();

  if (!value) {
    return 'Введіть пароль.';
  }

  if (value.length < 6) {
    return 'Пароль має містити щонайменше 6 символів.';
  }

  if (value.length > 64) {
    return 'Пароль має містити не більше 64 символів.';
  }

  return '';
}

export function validateConfirmPassword(password: string, confirmPassword: string) {
  const value = confirmPassword.trim();

  if (!value) {
    return 'Підтвердіть пароль.';
  }

  if (password.trim() !== value) {
    return 'Паролі не збігаються.';
  }

  return '';
}

export function validatePhoto(hasPhoto: boolean) {
  return hasPhoto ? '' : 'Оберіть і обріжте фото користувача.';
}

export function validateRegisterField(
  field: RegisterFormField,
  values: RegisterFormValues,
  hasPhoto: boolean
) {
  switch (field) {
    case 'firstName':
      return validateFirstName(values.firstName);
    case 'lastName':
      return validateLastName(values.lastName);
    case 'email':
      return validateEmail(values.email);
    case 'password':
      return validatePassword(values.password);
    case 'confirmPassword':
      return validateConfirmPassword(values.password, values.confirmPassword);
    case 'photo':
      return validatePhoto(hasPhoto);
    default:
      return '';
  }
}

export function validateRegisterForm(
  values: RegisterFormValues,
  hasPhoto: boolean
): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  ([
    'firstName',
    'lastName',
    'email',
    'password',
    'confirmPassword',
    'photo',
  ] as RegisterFormField[]).forEach((field) => {
    const errorMessage = validateRegisterField(field, values, hasPhoto);

    if (errorMessage) {
      errors[field] = errorMessage;
    }
  });

  return errors;
}

export function getRegisterApiErrorMessage(error: unknown) {
  if (!error || typeof error !== 'object' || !('data' in error)) {
    return 'Не вдалося завершити реєстрацію. Спробуйте ще раз.';
  }

  const data = error.data;

  if (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string') {
    return data.message;
  }

  if (data && typeof data === 'object' && 'errors' in data) {
    const modelState = data.errors;

    if (modelState && typeof modelState === 'object') {
      const firstError = Object.values(modelState)
        .flat()
        .find((message): message is string => typeof message === 'string');

      if (firstError) {
        return firstError;
      }
    }
  }

  if (data && typeof data === 'object' && 'title' in data && typeof data.title === 'string') {
    return data.title;
  }

  return 'Не вдалося завершити реєстрацію. Спробуйте ще раз.';
}
