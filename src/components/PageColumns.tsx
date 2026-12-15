import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { PageFit } from '../fit';

/** Two columns on a tablet, one stack on a phone; the same tree either way, so a turn remounts nothing */
export default function PageColumns({
  fit,
  gap = 0,
  children,
}: {
  fit: PageFit;
  /** between the cards inside a column */
  gap?: number;
  children: [ReactNode, ReactNode];
}) {
  const two = fit.columns === 2;
  // a set width, not flex: Yoga keeps a stale flex basis when a live resize turns the stack into a row
  const column = [{ gap }, two && { width: fit.column }];
  return (
    <View style={[{ gap }, two && styles.row]}>
      <View style={column}>{children[0]}</View>
      <View style={column}>{children[1]}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
});
