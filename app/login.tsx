import { Redirect, router } from 'expo-router';
import { Image } from 'expo-image';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { CustomButton } from '@/components/ui/custom-button';
import { CustomInput } from '@/components/ui/custom-input';
import { RootState } from '@/store';
import { setUser } from '@/store/auth-slice';
import { useLoginMutation } from '@/store/categoriesApi';

type LoginValues = {
  email: string;
  password: string;
};

type LoginErrors = Partial<Record<keyof LoginValues, string>>;

const initialValues: LoginValues = {
  email: '',
  password: '',
};

function validateEmail(email: string) {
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

function validatePassword(password: string) {
  const value = password.trim();

  if (!value) {
    return 'Введіть пароль.';
  }

  if (value.length < 4) {
    return 'Пароль має містити щонайменше 4 символи.';
  }

  return '';
}

export default function LoginScreen() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const [values, setValues] = useState<LoginValues>(initialValues);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [login, { isLoading }] = useLoginMutation();

  if (currentUser) {
    return <Redirect href="/(tabs)" />;
  }

  const handleChange = (field: keyof LoginValues) => (value: string) => {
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

  const handleSubmit = async () => {
    const nextErrors: LoginErrors = {
      email: validateEmail(values.email) || undefined,
      password: validatePassword(values.password) || undefined,
    };

    setErrors(nextErrors);
    setSubmitError('');

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    try {
      const response = await login({
        email: values.email.trim(),
        password: values.password.trim(),
      }).unwrap();

      dispatch(setUser(response.user));
      setValues(initialValues);
    } catch (error) {
      const apiMessage =
        typeof error === 'object' &&
        error &&
        'data' in error &&
        typeof error.data === 'object' &&
        error.data &&
        'message' in error.data &&
        typeof error.data.message === 'string'
          ? error.data.message
          : 'Не вдалося увійти. Перевірте email і пароль.';

      setSubmitError(apiMessage);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-black">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 72, paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled">
        <View className="rounded-[32px] border border-zinc-800 bg-zinc-900 p-6">
          <View className="items-center">
            <Image
              source={require('../assets/images/icon.png')}
              style={{ width: 112, height: 112, borderRadius: 999 }}
              contentFit="cover"
            />
          </View>

          <Text className="mt-6 text-center text-3xl font-bold text-white">Вхід у застосунок</Text>
          <Text className="mt-3 text-center text-base leading-6 text-zinc-300">
            Дані для входу перевіряються на сервері через `POST /api/auth/login`.
          </Text>

          <View className="mt-8">
            <CustomInput
              label="Email"
              placeholder="anna.melnyk@example.com"
              value={values.email}
              onChangeText={handleChange('email')}
              error={errors.email}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
            />

            <CustomInput
              label="Пароль"
              placeholder="anna1234"
              value={values.password}
              onChangeText={handleChange('password')}
              error={errors.password}
              secureTextEntry
            />
          </View>

          {submitError ? <Text className="mb-4 text-sm text-rose-400">{submitError}</Text> : null}

          <CustomButton
            title={isLoading ? 'Входимо...' : 'Увійти'}
            onPress={handleSubmit}
            loading={isLoading}
          />

          <View className="mt-5 items-center">
            <Text className="text-sm text-zinc-400">Ще не маєте акаунта?</Text>
            <Pressable onPress={() => router.push('/register')} className="mt-2">
              <Text className="text-base font-semibold text-emerald-400">Створити акаунт</Text>
            </Pressable>
          </View>

          <View className="mt-6 rounded-2xl border border-zinc-800 bg-black/40 p-4">
            <Text className="text-sm font-semibold uppercase tracking-[1px] text-zinc-500">
              Тестовий користувач
            </Text>
            <Text className="mt-3 text-sm leading-6 text-zinc-300">
              Email: anna.melnyk@example.com
            </Text>
            <Text className="text-sm leading-6 text-zinc-300">
              Пароль: anna1234
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
