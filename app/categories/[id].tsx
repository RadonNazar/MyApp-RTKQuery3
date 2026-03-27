import { Image } from 'expo-image';
import { Redirect, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useSelector } from 'react-redux';

import { CustomButton } from '@/components/ui/custom-button';
import { CustomInput } from '@/components/ui/custom-input';
import {
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
} from '@/store/categoriesApi';
import { RootState } from '@/store';
import {
  CategoryFormErrors,
  CategoryFormValues,
  getApiErrorMessage,
  validateCategoryForm,
  validateImageUrl,
  validateName,
} from '@/utils/category-form';

const initialValues: CategoryFormValues = {
  name: '',
  imageUrl: '',
};

export default function EditCategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const categoryId = Number(id);
  const user = useSelector((state: RootState) => state.auth.user);

  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const [updateCategory, { isLoading: isUpdating }] = useUpdateCategoryMutation();

  const category = categories.find((item) => item.id === categoryId);

  const [values, setValues] = useState<CategoryFormValues>(initialValues);
  const [errors, setErrors] = useState<CategoryFormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (category && !initialized) {
      setValues({
        name: category.name,
        imageUrl: '',
      });
      setInitialized(true);
    }
  }, [category, initialized]);

  if (!user) {
    return <Redirect href="/login" />;
  }

  const handleChange = (field: keyof CategoryFormValues) => (value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));
    setSubmitError('');
  };

  const handleBlur = (field: keyof CategoryFormValues) => () => {
    const validationMessage =
      field === 'name'
        ? validateName(values.name)
        : validateImageUrl(values.imageUrl, { allowEmpty: true });

    setErrors((current) => ({
      ...current,
      [field]: validationMessage || undefined,
    }));
  };

  const handleSubmit = async () => {
    if (!category) {
      return;
    }

    const nextErrors = validateCategoryForm(values, { allowEmpty: true });

    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      await updateCategory({
        id: category.id,
        name: values.name.trim(),
        imageUrl: values.imageUrl.trim() || undefined,
      }).unwrap();

      router.back();
    } catch (error) {
      setSubmitError(getApiErrorMessage(error));
    }
  };

  if (isLoading || !initialized) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="text-white">Завантаження...</Text>
      </View>
    );
  }

  if (!category) {
    return (
      <View className="flex-1 items-center justify-center bg-black px-6">
        <Stack.Screen options={{ title: 'Категорію не знайдено' }} />
        <Text className="text-center text-lg text-white">
          Категорію не знайдено.
        </Text>
        <View className="mt-6 w-full">
          <CustomButton title="Повернутися назад" onPress={() => router.back()} />
        </View>
      </View>
    );
  }

  const previewImage = values.imageUrl.trim() || category.imageUrl;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-black">
      <Stack.Screen options={{ title: `Редагування: ${category.name}` }} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 32, paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled">
        <View className="rounded-[28px] border border-zinc-800 bg-zinc-900 p-6">
          <Text className="text-3xl font-bold text-white">Редагувати категорію</Text>
          <Text className="mt-3 text-base leading-6 text-zinc-300">
            Поточне фото вже показане нижче. Якщо хочете змінити лише назву, поле з новим фото
            можна залишити порожнім.
          </Text>

          <View className="mt-8 overflow-hidden rounded-3xl border border-zinc-800 bg-black/50">
            <Image
              source={{ uri: previewImage }}
              style={{ width: '100%', height: 220 }}
              contentFit="cover"
            />
          </View>

          <Text className="mt-3 text-sm text-zinc-500">
            Поточне фото: {category.imageUrl}
          </Text>

          <View className="mt-8">
            <CustomInput
              label="Назва"
              placeholder="Наприклад, Kids"
              value={values.name}
              onChangeText={handleChange('name')}
              onBlur={handleBlur('name')}
              error={errors.name}
              hint="2-40 символів. Назва оновиться обов'язково."
              autoCapitalize="words"
              returnKeyType="next"
            />

            <CustomInput
              label="Нове фото"
              placeholder="Залиште порожнім, щоб зберегти поточне фото"
              value={values.imageUrl}
              onChangeText={handleChange('imageUrl')}
              onBlur={handleBlur('imageUrl')}
              error={errors.imageUrl}
              hint="Можна ввести новий URL або шлях виду /images/...."
              autoCapitalize="none"
              keyboardType="url"
              autoCorrect={false}
            />
          </View>

          {submitError ? <Text className="mb-4 text-sm text-rose-400">{submitError}</Text> : null}

          <CustomButton
            title={isUpdating ? 'Оновлення...' : 'Оновити категорію'}
            onPress={handleSubmit}
            loading={isUpdating}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
