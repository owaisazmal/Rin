import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { FONT, RADIUS, SCALE, useTheme } from '../theme';

/** The 44pt round, bordered control used for header actions, close and back; a caption makes it a pill */
export default function RoundButton({
  label,
  caption,
  onPress,
  hitSlop = 10,
  children,
}: {
  label: string;
  caption?: string;
  onPress: () => void;
  hitSlop?: number;
  children: ReactNode;
}) {
  const { palette } = useTheme();
  return (
    <Pressable
      hitSlop={hitSlop}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      // no android_ripple: it would replace the background, border and all
      style={({ pressed }) => [
        styles.btn,
        caption ? styles.pill : null,
        { borderColor: palette.lineFaint, backgroundColor: palette.card },
        pressed && { opacity: 0.6 },
      ]}
    >
      {children}
      {caption ? (
        <Text
          style={[styles.caption, { color: palette.ink }]}
          maxFontSizeMultiplier={SCALE.heading}
          numberOfLines={1}
        >
          {caption}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    width: 'auto',
    flexDirection: 'row',
    gap: 8,
    paddingLeft: 14,
    paddingRight: 16,
  },
  caption: {
    fontSize: 11,
    fontFamily: FONT.bold,
    letterSpacing: 2,
  },
});
