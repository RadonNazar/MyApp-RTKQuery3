import { useState } from 'react';
import { FlatList, Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useDispatch, useSelector } from 'react-redux';

import {
  useGetCategoriesQuery,
  useDeleteCategoryMutation,
} from '@/store/categoriesApi';

import { ConfirmModal } from '@/components/ui/confirm-modal';
import { RootState } from '@/store';
import { logout } from '@/store/auth-slice';

export default function HomeScreen() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const [deleteCategory, { isLoading: isDeleting }] =
    useDeleteCategoryMutation();

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  function openModal(id: number) {
    setSelectedId(id);
    setModalVisible(true);
  }

  function closeModal() {
    setModalVisible(false);
    setSelectedId(null);
  }

  async function handleDelete() {
    if (!selectedId) return;

    try {
      await deleteCategory(selectedId).unwrap();
      closeModal();
    } catch (e) {
      console.log(e);
    }
  }

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-black">
        <Text className="text-white">Loading...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black p-4">
      {user ? (
        <View className="mb-6 flex-row items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
          <View className="flex-row items-center">
            <Image
              source={{ uri: user.imageUrl }}
              style={{ width: 52, height: 52, borderRadius: 999 }}
              contentFit="cover"
            />

            <View className="ml-3">
              <Text className="text-lg font-semibold text-white">
                {user.firstName} {user.lastName}
              </Text>
              <Text className="text-sm text-zinc-400">{user.email}</Text>
            </View>
          </View>

          <Pressable onPress={() => dispatch(logout())}>
            <Text className="font-semibold text-rose-400">Вийти</Text>
          </Pressable>
        </View>
      ) : null}

      <FlatList
        data={categories}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View className="mb-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
            <Text className="text-white text-lg font-semibold">{item.name}</Text>

            <View className="mt-3 flex-row gap-5">
              <Pressable onPress={() => router.push(`/categories/${item.id}`)}>
                <Text className="text-emerald-400">Редагувати</Text>
              </Pressable>

              <Pressable onPress={() => openModal(item.id)}>
                <Text className="text-red-500">Видалити</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      <ConfirmModal
        visible={modalVisible}
        onCancel={closeModal}
        onConfirm={handleDelete}
        loading={isDeleting}
      />
    </View>
  );
}
