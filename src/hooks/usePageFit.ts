import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { pageFit } from '../fit';

/** One column or two for this window, kept current through a turn, a fold or a Split View resize */
export function usePageFit() {
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return pageFit(window, insets);
}
