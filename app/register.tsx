import * as ImagePicker from 'expo-image-picker';
import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { CustomButton } from '@/components/ui/custom-button';
import { CustomInput } from '@/components/ui/custom-input';
import { PhotoPicker } from '@/components/ui/photo-picker';
import { RootState } from '@/store';
import { setUser } from '@/store/auth-slice';
import { useRegisterMutation } from '@/store/categoriesApi';
import {
  getRegisterApiErrorMessage,
  RegisterFormErrors,
  RegisterFormField,
  RegisterFormValues,
  validateRegisterField,
  validateRegisterForm,
} from '@/utils/register-form';

type SelectedPhoto = {
  uri: string;
  fileName: string;
  mimeType: string;
  width: number;
  height: number;
  file?: File;
};

const initialValues: RegisterFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export default function RegisterScreen() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<SelectedPhoto | null>(null);
  const [register, { isLoading }] = useRegisterMutation();

  if (currentUser) {
    return <Redirect href="/(tabs)" />;
  }

  const hasPhoto = Boolean(selectedPhoto);

  const handleChange = (field: keyof RegisterFormValues) => (value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
      ...(field === 'password' ? { confirmPassword: undefined } : {}),
    }));
    setSubmitError('');
  };

  const handleBlur = (field: RegisterFormField) => () => {
    const errorMessage = validateRegisterField(field, values, hasPhoto);

    setErrors((current) => ({
      ...current,
      [field]: errorMessage || undefined,
    }));
  };

  const handlePickPhoto = async () => {
    setSubmitError('');

    if (Platform.OS !== 'web') {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        setErrors((current) => ({
          ...current,
          photo: 'Дозвольте доступ до галереї, щоб обрати фото користувача.',
        }));
        return;
      }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]) {
      return;
    }

    const asset = result.assets[0];

    setSelectedPhoto({
      uri: asset.uri,
      fileName: asset.fileName ?? `user-${Date.now()}.jpg`,
      mimeType: asset.mimeType ?? 'image/jpeg',
      width: asset.width,
      height: asset.height,
      file: asset.file,
    });

    setErrors((current) => ({
      ...current,
      photo: undefined,
    }));
  };

  const handleClearPhoto = () => {
    setSelectedPhoto(null);
    setErrors((current) => ({
      ...current,
      photo: undefined,
    }));
  };

  const handleSubmit = async () => {
    const nextErrors = validateRegisterForm(values, hasPhoto);

    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0 || !selectedPhoto) {
      return;
    }

    const formData = new FormData();
    formData.append('firstName', values.firstName.trim());
    formData.append('lastName', values.lastName.trim());
    formData.append('email', values.email.trim());
    formData.append('password', values.password.trim());
    formData.append('confirmPassword', values.confirmPassword.trim());

    if (Platform.OS === 'web' && selectedPhoto.file) {
      formData.append('photo', selectedPhoto.file);
    } else {
      formData.append('photo', {
        uri: selectedPhoto.uri,
        name: selectedPhoto.fileName,
        type: selectedPhoto.mimeType,
      } as unknown as Blob);
    }

    try {
      const response = await register(formData).unwrap();
      dispatch(setUser(response.user));
      router.replace('/(tabs)');
    } catch (error) {
      setSubmitError(getRegisterApiErrorMessage(error));
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-black">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 56, paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled">
        <View className="rounded-[32px] border border-zinc-800 bg-zinc-900 p-6">
          <Text className="text-3xl font-bold text-white">Реєстрація користувача</Text>
          <Text className="mt-3 text-base leading-6 text-zinc-300">
            Створюємо акаунт через серверний `POST /api/auth/register`. Для фото відкривається
            системний picker із обрізанням під квадрат.
          </Text>

          <View className="mt-8">
            <PhotoPicker
              label="Фото профілю"
              previewUri={selectedPhoto?.uri}
              metaText={
                selectedPhoto
                  ? `${selectedPhoto.fileName} • ${selectedPhoto.width}x${selectedPhoto.height}`
                  : undefined
              }
              hint="На iPhone та Android після вибору відкривається стандартне обрізання фото 1:1."
              error={errors.photo}
              disabled={isLoading}
              onPick={handlePickPhoto}
              onClear={handleClearPhoto}
            />

            <CustomInput
              label="Ім'я"
              placeholder="Anna"
              value={values.firstName}
              onChangeText={handleChange('firstName')}
              onBlur={handleBlur('firstName')}
              error={errors.firstName}
              autoCapitalize="words"
              returnKeyType="next"
            />

            <CustomInput
              label="Прізвище"
              placeholder="Melnyk"
              value={values.lastName}
              onChangeText={handleChange('lastName')}
              onBlur={handleBlur('lastName')}
              error={errors.lastName}
              autoCapitalize="words"
              returnKeyType="next"
            />

            <CustomInput
              label="Email"
              placeholder="anna.melnyk@example.com"
              value={values.email}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              error={errors.email}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
              returnKeyType="next"
            />

            <CustomInput
              label="Пароль"
              placeholder="Не менше 6 символів"
              value={values.password}
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              error={errors.password}
              secureTextEntry
              returnKeyType="next"
            />

            <CustomInput
              label="Підтвердження пароля"
              placeholder="Повторіть пароль"
              value={values.confirmPassword}
              onChangeText={handleChange('confirmPassword')}
              onBlur={handleBlur('confirmPassword')}
              error={errors.confirmPassword}
              secureTextEntry
              returnKeyType="done"
            />
          </View>

          {submitError ? <Text className="mb-4 text-sm text-rose-400">{submitError}</Text> : null}

          <CustomButton
            title={isLoading ? 'Реєструємо...' : 'Створити акаунт'}
            onPress={handleSubmit}
            loading={isLoading}
          />

          <View className="mt-5 items-center">
            <Text className="text-sm text-zinc-400">Вже маєте акаунт?</Text>
            <Pressable onPress={() => router.replace('/login')} className="mt-2">
              <Text className="text-base font-semibold text-emerald-400">Повернутися до входу</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
