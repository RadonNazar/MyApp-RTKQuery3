import { FlatList, RefreshControl, Text, View } from 'react-native';
import { useSelector } from 'react-redux';

import { useAppLocale } from '@/constants/localization';
import { ProfileAvatar } from '@/components/ui/profile-avatar';
import { RootState } from '@/store';
import { useGetCategoriesQuery } from '@/store/categoriesApi';

export default function HomeScreen() {
  const { data: categories = [], isLoading, isError, refetch } = useGetCategoriesQuery();
  const { copy, palette } = useAppLocale();
  const storedUser = useSelector((state: RootState) => state.user.profile);

  const textPrimary = palette.textPrimary;
  const textSecondary = palette.textSecondary;
  const textMuted = palette.textMuted;

  return (
    <FlatList
      data={categories}
      keyExtractor={(item) => String(item.id)}
      className="flex-1"
      contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 36 }}
      refreshControl={
        <RefreshControl
          refreshing={isLoading}
          onRefresh={refetch}
          tintColor={palette.accent}
          colors={[palette.accent]}
        />
      }
      ListHeaderComponent={
        <View>
          <View
            className="rounded-[30px] border p-6"
            style={{ backgroundColor: palette.panelBg, borderColor: palette.panelBorder }}>
            <View className="flex-row items-center justify-between">
              <View
                className="rounded-full px-4 py-2"
                style={{ backgroundColor: palette.badgeBg }}>
                <Text className="text-xs font-semibold uppercase tracking-[1.2px]" style={{ color: palette.badgeText }}>
                  {copy.home.localeCaption}: {copy.localeLabel}
                </Text>
              </View>
              <View className="h-3 w-16 rounded-full" style={{ backgroundColor: palette.accent }} />
            </View>

            <Text className="mt-5 text-3xl font-bold" style={{ color: textPrimary }}>
              {copy.home.title}
            </Text>
            <Text className="mt-3 text-base leading-6" style={{ color: textSecondary }}>
              {copy.home.subtitle}
            </Text>

          <View
            className="mt-6 rounded-[24px] border p-4"
            style={{
              backgroundColor: palette.secondaryPanelBg,
              borderColor: palette.secondaryPanelBorder,
              }}>
              <Text className="text-sm font-semibold uppercase tracking-[1px]" style={{ color: palette.accent }}>
                {copy.home.noteTitle}
              </Text>
              <Text className="mt-3 text-sm leading-6" style={{ color: textSecondary }}>
                {copy.home.noteBody}
              </Text>
              <Text className="mt-3 text-sm font-medium" style={{ color: textMuted }}>
                {copy.home.styleCaption}
              </Text>
            </View>
          </View>

          <View
            className="mt-4 rounded-[26px] border p-5"
            style={{ backgroundColor: palette.itemBg, borderColor: palette.itemBorder }}>
            {storedUser ? (
              <View className="flex-row items-center gap-4">
                <ProfileAvatar
                  firstName={storedUser.firstName}
                  lastName={storedUser.lastName}
                  size={72}
                  backgroundColor={palette.accent}
                  textColor={palette.buttonText}
                  borderColor={palette.panelBorder}
                />
                <View className="flex-1">
                  <Text className="text-sm font-semibold uppercase tracking-[1px]" style={{ color: palette.accent }}>
                    {copy.home.savedUserTitle}
                  </Text>
                  <Text className="mt-2 text-xl font-bold" style={{ color: textPrimary }}>
                    {storedUser.firstName} {storedUser.lastName}
                  </Text>
                  <Text className="mt-2 text-sm leading-5" style={{ color: textSecondary }}>
                    {storedUser.email}
                  </Text>
                  {storedUser.city ? (
                    <Text className="mt-2 text-sm leading-5" style={{ color: textMuted }}>
                      {storedUser.city}
                    </Text>
                  ) : null}
                </View>
              </View>
            ) : (
              <View>
                <Text className="text-sm font-semibold uppercase tracking-[1px]" style={{ color: palette.accent }}>
                  {copy.home.noUserTitle}
                </Text>
                <Text className="mt-3 text-sm leading-6" style={{ color: textSecondary }}>
                  {copy.home.noUserBody}
                </Text>
              </View>
            )}
          </View>

          {isLoading ? (
            <Text className="mt-6 text-base font-medium" style={{ color: textSecondary }}>
              {copy.home.loading}
            </Text>
          ) : null}

          {isError ? (
            <Text
              className="mt-6 text-base font-medium"
              style={{ color: palette.error }}
              onPress={() => refetch()}>
              {copy.home.error}
            </Text>
          ) : null}
        </View>
      }
      ItemSeparatorComponent={() => <View className="h-3" />}
      renderItem={({ item, index }) => (
        <View
          className="rounded-[26px] border p-5"
          style={{ backgroundColor: palette.itemBg, borderColor: palette.itemBorder }}>
          <View className="flex-row items-center justify-between">
            <View className="h-2.5 w-14 rounded-full" style={{ backgroundColor: index % 2 === 0 ? palette.accent : palette.accentSoft }} />
            <Text className="text-xs font-semibold uppercase tracking-[1px]" style={{ color: palette.textMuted }}>
              #{item.id}
            </Text>
          </View>

          <Text className="mt-4 text-xl font-bold" style={{ color: textPrimary }}>
            {item.name}
          </Text>
          <Text className="mt-3 text-xs font-semibold uppercase tracking-[1px]" style={{ color: palette.textMuted }}>
            {copy.home.itemCaption}
          </Text>
          <Text className="mt-2 text-sm leading-5" style={{ color: textSecondary }}>
            {item.imageUrl}
          </Text>
        </View>
      )}
      ListEmptyComponent={
        !isLoading && !isError ? (
          <View
            className="mt-6 rounded-[26px] border p-5"
            style={{ backgroundColor: palette.itemBg, borderColor: palette.itemBorder }}>
            <Text className="text-base font-medium" style={{ color: textMuted }}>
              {copy.home.empty}
            </Text>
          </View>
        ) : null
      }
    />
  );
}
