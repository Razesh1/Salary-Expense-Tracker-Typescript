
import {
  useState,
  useEffect,
  type Dispatch,
  type SetStateAction
} from 'react';

function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {

  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const savedData = localStorage.getItem(key);

      if (savedData === null) {
        return initialValue;
      }

      return JSON.parse(savedData) as T;

    } catch (error) {
      console.error('Error loading LocalStorage data:', error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('Error saving LocalStorage data:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
