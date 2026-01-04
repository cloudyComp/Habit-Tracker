import AsyncStorage from '@react-native-async-storage/async-storage';

export const useStorage = () => {
  const saveData = async (key, value) => {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  };

  const loadData = async (key) => {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  };

  const clearAll = async () => {
    await AsyncStorage.clear();
  };

  return { saveData, loadData, clearAll };
};
