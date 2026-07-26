import {
  ActivityIndicator,
  Pressable,
  Text,
} from "react-native";

interface Props {
  title: string;
  loading?: boolean;
  onPress: () => void;
}

export default function Button({
  title,
  loading,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={{
        height: 56,
        backgroundColor: "#2563EB",
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text
          style={{
            color: "#fff",
            fontWeight: "700",
            fontSize: 16,
          }}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}