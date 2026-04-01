import { useEffect, useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { ProfileAvatar } from '@/components/ui/profile-avatar';
import { CustomButton } from '@/components/ui/custom-button';
import { CustomInput } from '@/components/ui/custom-input';
import { useAppLocale } from '@/constants/localization';
import { RootState } from '@/store';
import { clearStoredUser, setStoredUser, type StoredUser } from '@/store/user-slice';
import { removeStoredUserProfile, saveStoredUserProfile } from '@/utils/user-storage';

type ProfileFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  bio: string;
};

type ProfileFormErrors = Partial<Record<keyof ProfileFormValues, string>>;

const EMPTY_VALUES: ProfileFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  city: '',
  bio: '',
};

function mapStoredUserToForm(user: StoredUser | null): ProfileFormValues {
  if (!user) {
    return EMPTY_VALUES;
  }

  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    city: user.city,
    bio: user.bio,
  };
}

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const storedUser = useSelector((state: RootState) => state.user.profile);
  const { copy, palette, code } = useAppLocale();

  const [values, setValues] = useState<ProfileFormValues>(() => mapStoredUserToForm(storedUser));
  const [errors, setErrors] = useState<ProfileFormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  useEffect(() => {
    setValues(mapStoredUserToForm(storedUser));
    setErrors({});
    setSubmitError('');
  }, [storedUser]);

  const inputColors = useMemo(
    () => ({
      label: palette.inputLabel,
      text: palette.inputText,
      placeholder: palette.inputPlaceholder,
      border: palette.inputBorder,
      background: palette.inputBg,
      hint: palette.inputHint,
      error: palette.error,
      errorBorder: palette.inputErrorBorder,
      errorBackground: palette.inputErrorBg,
    }),
    [palette]
  );

  const updatedAtLabel = storedUser?.updatedAt
    ? new Date(storedUser.updatedAt).toLocaleString(code === 'pl' ? 'pl-PL' : code === 'ru' ? 'ru-RU' : 'uk-UA')
    : copy.profile.updatedFallback;

  const handleChange = (field: keyof ProfileFormValues) => (value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));
    setSubmitError('');
    setSuccessMessage('');
  };

  const validateField = (field: keyof ProfileFormValues) => {
    const value = values[field].trim();

    switch (field) {
      case 'firstName':
        if (!value) return copy.profile.firstNameRequired;
        if (value.length < 2) return copy.profile.firstNameTooShort;
        return '';
      case 'lastName':
        if (!value) return copy.profile.lastNameRequired;
        if (value.length < 2) return copy.profile.lastNameTooShort;
        return '';
      case 'email':
        if (!value) return copy.profile.emailRequired;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return copy.profile.emailInvalid;
        return '';
      case 'city':
        if (value.length > 40) return copy.profile.cityTooLong;
        return '';
      case 'bio':
        if (value.length > 160) return copy.profile.bioTooLong;
        return '';
      default:
        return '';
    }
  };

  const handleBlur = (field: keyof ProfileFormValues) => () => {
    const validationMessage = validateField(field);

    setErrors((current) => ({
      ...current,
      [field]: validationMessage || undefined,
    }));
  };

  const handleSave = async () => {
    const nextErrors: ProfileFormErrors = {
      firstName: validateField('firstName') || undefined,
      lastName: validateField('lastName') || undefined,
      email: validateField('email') || undefined,
      city: validateField('city') || undefined,
      bio: validateField('bio') || undefined,
    };

    setErrors(nextErrors);
    setSubmitError('');
    setSuccessMessage('');

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    const nextProfile: StoredUser = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      city: values.city.trim(),
      bio: values.bio.trim(),
      updatedAt: new Date().toISOString(),
    };

    try {
      setIsSaving(true);
      await saveStoredUserProfile(nextProfile);
      dispatch(setStoredUser(nextProfile));
      setSuccessMessage(copy.profile.savedMessage);
    } catch {
      setSubmitError(copy.profile.saveError);
    } finally {
      setIsSaving(false);
    }
  };

  const handleClear = async () => {
    try {
      setIsClearing(true);
      await removeStoredUserProfile();
      dispatch(clearStoredUser());
      setValues(EMPTY_VALUES);
      setErrors({});
      setSubmitError('');
      setSuccessMessage(copy.profile.clearedMessage);
    } catch {
      setSubmitError(copy.profile.clearError);
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1"
      style={{ backgroundColor: palette.screenBg }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 36 }}
        keyboardShouldPersistTaps="handled">
        <View
          className="rounded-[30px] border p-6"
          style={{ backgroundColor: palette.panelBg, borderColor: palette.panelBorder }}>
          <View className="flex-row items-center justify-between">
            <View className="rounded-full px-4 py-2" style={{ backgroundColor: palette.badgeBg }}>
              <Text className="text-xs font-semibold uppercase tracking-[1.2px]" style={{ color: palette.badgeText }}>
                {copy.profile.badge}
              </Text>
            </View>
            <View className="h-3 w-16 rounded-full" style={{ backgroundColor: palette.accent }} />
          </View>

          <Text className="mt-5 text-3xl font-bold" style={{ color: palette.textPrimary }}>
            {copy.profile.title}
          </Text>
          <Text className="mt-3 text-base leading-6" style={{ color: palette.textSecondary }}>
            {copy.profile.subtitle}
          </Text>

          <View
            className="mt-6 rounded-[26px] border p-5"
            style={{
              backgroundColor: palette.secondaryPanelBg,
              borderColor: palette.secondaryPanelBorder,
            }}>
            <View className="flex-row items-center gap-4">
              <ProfileAvatar
                firstName={values.firstName || storedUser?.firstName}
                lastName={values.lastName || storedUser?.lastName}
                backgroundColor={palette.accent}
                textColor={palette.buttonText}
                borderColor={palette.panelBorder}
              />

              <View className="flex-1">
                <Text className="text-lg font-bold" style={{ color: palette.textPrimary }}>
                  {storedUser
                    ? `${storedUser.firstName} ${storedUser.lastName}`
                    : copy.profile.emptyTitle}
                </Text>
                <Text className="mt-2 text-sm leading-5" style={{ color: palette.textSecondary }}>
                  {storedUser ? storedUser.email : copy.profile.emptyBody}
                </Text>
                <Text className="mt-3 text-xs font-semibold uppercase tracking-[1px]" style={{ color: palette.textMuted }}>
                  {copy.profile.updatedLabel}: {updatedAtLabel}
                </Text>
              </View>
            </View>
          </View>

          <View className="mt-8">
            <CustomInput
              label={copy.profile.firstNameLabel}
              placeholder={copy.profile.firstNamePlaceholder}
              value={values.firstName}
              onChangeText={handleChange('firstName')}
              onBlur={handleBlur('firstName')}
              error={errors.firstName}
              hint={copy.profile.firstNameHint}
              autoCapitalize="words"
              colors={inputColors}
            />

            <CustomInput
              label={copy.profile.lastNameLabel}
              placeholder={copy.profile.lastNamePlaceholder}
              value={values.lastName}
              onChangeText={handleChange('lastName')}
              onBlur={handleBlur('lastName')}
              error={errors.lastName}
              hint={copy.profile.lastNameHint}
              autoCapitalize="words"
              colors={inputColors}
            />

            <CustomInput
              label={copy.profile.emailLabel}
              placeholder={copy.profile.emailPlaceholder}
              value={values.email}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              error={errors.email}
              hint={copy.profile.emailHint}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
              colors={inputColors}
            />

            <CustomInput
              label={copy.profile.cityLabel}
              placeholder={copy.profile.cityPlaceholder}
              value={values.city}
              onChangeText={handleChange('city')}
              onBlur={handleBlur('city')}
              error={errors.city}
              hint={copy.profile.cityHint}
              autoCapitalize="words"
              colors={inputColors}
            />

            <CustomInput
              label={copy.profile.bioLabel}
              placeholder={copy.profile.bioPlaceholder}
              value={values.bio}
              onChangeText={handleChange('bio')}
              onBlur={handleBlur('bio')}
              error={errors.bio}
              hint={copy.profile.bioHint}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              colors={inputColors}
            />
          </View>

          {submitError ? (
            <Text className="mb-4 text-sm" style={{ color: palette.error }}>
              {submitError}
            </Text>
          ) : null}
          {successMessage ? (
            <Text className="mb-4 text-sm" style={{ color: palette.success }}>
              {successMessage}
            </Text>
          ) : null}

          <View className="flex-row gap-3">
            <View className="flex-1">
              <CustomButton
                title={isSaving ? copy.profile.saving : copy.profile.save}
                onPress={handleSave}
                loading={isSaving}
                colors={{
                  background: palette.buttonBg,
                  text: palette.buttonText,
                  disabledBackground: palette.buttonDisabledBg,
                  disabledText: palette.buttonDisabledText,
                }}
              />
            </View>
            <View className="flex-1">
              <CustomButton
                title={isClearing ? copy.profile.clearing : copy.profile.clear}
                onPress={handleClear}
                disabled={!storedUser}
                loading={isClearing}
                colors={{
                  background: palette.secondaryPanelBg,
                  text: palette.textPrimary,
                  disabledBackground: palette.buttonDisabledBg,
                  disabledText: palette.buttonDisabledText,
                }}
              />
            </View>
          </View>

          <View
            className="mt-6 rounded-2xl border p-4"
            style={{
              backgroundColor: palette.secondaryPanelBg,
              borderColor: palette.secondaryPanelBorder,
            }}>
            <Text className="text-sm font-semibold uppercase tracking-[1px]" style={{ color: palette.textMuted }}>
              {copy.profile.helperTitle}
            </Text>
            <Text className="mt-3 text-sm leading-6" style={{ color: palette.textSecondary }}>
              {copy.profile.helperBody}
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
