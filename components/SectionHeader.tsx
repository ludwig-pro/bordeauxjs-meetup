import { Text } from "react-native";

interface SectionHeaderProps {
  title: string;
}

export function SectionHeader({ title }: SectionHeaderProps) {
  return <Text className="text-white text-xl font-bold mb-4">{title}</Text>;
}
