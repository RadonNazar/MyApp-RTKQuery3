import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

type PhotoPickerProps = {
  label: string;
  previewUri?: string | null;
  metaText?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  onPick: () => void;
  onClear?: () => void;
};

export function PhotoPicker({
  label,
  previewUri,
  metaText,
  hint,
  error,
  disabled = false,
  onPick,
  onClear,
}: PhotoPickerProps) {
  const frameClasses = error
    ? 'border-rose-500 bg-rose-950/20'
    : 'border-zinc-700 bg-zinc-950';

  return (
    <View className="mb-5">
      <Text className="mb-2 text-sm font-semibold uppercase tracking-[1px] text-zinc-400">
        {label}
      </Text>

      <View className={`rounded-3xl border p-4 ${frameClasses}`}>
        <View className="items-center">
          {previewUri ? (
            <Image
              source={{ uri: previewUri }}
              style={{ width: 184, height: 184, borderRadius: 28 }}
              contentFit="cover"
            />
          ) : (
            <View className="h-[184px] w-[184px] items-center justify-center rounded-[28px] border border-dashed border-zinc-700 bg-black/40 px-4">
              <Text className="text-center text-sm leading-6 text-zinc-500">
                Фото ще не обране.
              </Text>
            </View>
          )}
        </View>

        {metaText ? (
          <Text className="mt-4 text-center text-sm leading-6 text-zinc-400">{metaText}</Text>
        ) : null}

        <View className="mt-4 flex-row items-center gap-4">
          <Pressable
            onPress={onPick}
            disabled={disabled}
            className={`min-h-12 flex-1 items-center justify-center rounded-2xl px-4 ${
              disabled ? 'bg-zinc-800' : 'bg-white'
            }`}>
            <Text className={`font-semibold ${disabled ? 'text-zinc-500' : 'text-zinc-950'}`}>
              {previewUri ? 'Змінити фото' : 'Обрати фото'}
            </Text>
          </Pressable>

          {previewUri && onClear ? (
            <Pressable
              onPress={onClear}
              disabled={disabled}
              className="min-h-12 items-center justify-center rounded-2xl border border-zinc-700 px-4">
              <Text className="font-semibold text-zinc-300">Очистити</Text>
            </Pressable>
          ) : null}
        </View>

        {error ? <Text className="mt-3 text-sm text-rose-400">{error}</Text> : null}
        {!error && hint ? <Text className="mt-3 text-sm leading-6 text-zinc-500">{hint}</Text> : null}
      </View>
    </View>
  );
}
