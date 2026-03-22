export type CategoryFormValues = {
  name: string;
  imageUrl: string;
};

export type CategoryFormErrors = Partial<Record<keyof CategoryFormValues, string>>;

type ValidateImageUrlOptions = {
  allowEmpty?: boolean;
};

export function validateName(name: string) {
  const value = name.trim();

  if (!value) {
    return 'Введіть назву категорії.';
  }

  if (value.length < 2) {
    return 'Назва має містити щонайменше 2 символи.';
  }

  if (value.length > 40) {
    return 'Назва має містити не більше 40 символів.';
  }

  return '';
}

export function validateImageUrl(
  imageUrl: string,
  options: ValidateImageUrlOptions = {}
) {
  const { allowEmpty = false } = options;
  const value = imageUrl.trim();

  if (!value) {
    return allowEmpty ? '' : 'Додайте посилання на зображення.';
  }

  const isAbsoluteUrl = /^https?:\/\/.+/i.test(value);
  const isServerPath = /^\/.+/.test(value);

  if (!isAbsoluteUrl && !isServerPath) {
    return 'Використайте повний URL або шлях, що починається з /.';
  }

  return '';
}

export function validateCategoryForm(
  values: CategoryFormValues,
  options: ValidateImageUrlOptions = {}
): CategoryFormErrors {
  const errors: CategoryFormErrors = {};

  const nameError = validateName(values.name);
  const imageUrlError = validateImageUrl(values.imageUrl, options);

  if (nameError) {
    errors.name = nameError;
  }

  if (imageUrlError) {
    errors.imageUrl = imageUrlError;
  }

  return errors;
}

export function getApiErrorMessage(error: unknown) {
  if (!error || typeof error !== 'object' || !('data' in error)) {
    return 'Не вдалося зберегти категорію. Спробуйте ще раз.';
  }

  const data = error.data;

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

  return 'Не вдалося зберегти категорію. Спробуйте ще раз.';
}
