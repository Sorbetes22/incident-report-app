import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";

type Option<T extends string> = {
  value: T;
  label: string;
  color?: string; // color cuando está seleccionado
};

type Props<T extends string> = {
  options: Option<T>[];
  selected: T;
  onSelect: (value: T) => void;
};

// Fila de botones donde solo uno puede estar seleccionado
export function ChipSelector<T extends string>({
  options,
  selected,
  onSelect,
}: Props<T>) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const isActive = option.value === selected;
        const activeColor = option.color ?? Colors.primary;

        return (
          <Pressable
            key={option.value}
            onPress={() => onSelect(option.value)}
            style={[
              styles.chip,
              isActive && {
                backgroundColor: activeColor,
                borderColor: activeColor,
              },
            ]}
          >
            <Text style={[styles.text, isActive && styles.activeText]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    backgroundColor: Colors.card,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  text: {
    color: Colors.muted,
    fontWeight: "bold",
  },
  activeText: {
    color: "#0b0f19",
  },
});
