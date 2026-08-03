import {
  Text,
  TextInput,
  View,
} from "react-native";

interface Props {
  label: string;
  value: string;
  placeholder?: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  multiline?: boolean;
}

export default function Input({
  label,
  value,
  placeholder,
  secureTextEntry,
  onChangeText,
}: Props) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text
        style={{
          marginBottom: 8,
          fontWeight: "600",
        }}
      >
        {label}
      </Text>

      <TextInput
        value={value}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        onChangeText={onChangeText}
        autoCapitalize="none"
        style={{
          borderWidth: 1,
          borderColor: "#E2E8F0",
          borderRadius: 14,
          padding: 16,
        }}
      />
    </View>
  );
}