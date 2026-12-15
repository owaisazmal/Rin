import { useEffect } from 'react';
import { Dimensions } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';
import { turnsFreely } from '../rotation';

/** app.json keeps Rin upright; a tablet, or a foldable opened up, is let go to turn with the device */
export function useTabletRotation() {
  useEffect(() => {
    const apply = () => {
      const change = turnsFreely(Dimensions.get('screen'))
        ? ScreenOrientation.unlockAsync()
        : ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
      change.catch((e) => console.warn('Rin could not set the screen orientation', e));
    };
    apply();
    // folding or unfolding changes the screen itself
    const sub = Dimensions.addEventListener('change', apply);
    return () => sub.remove();
  }, []);
}
