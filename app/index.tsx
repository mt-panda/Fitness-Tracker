import { useState } from "react";
import { StyleSheet, Button, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";



export default function Index() {
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = useState("");
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.testStyle, { color: theme.textPrimary }]}>
        Hello...! {name}
      </Text>
      <Button
        title="Click me"
        onPress={() =>
          name === "Tahir Rafiq"
            ? setName("Iqra Tahir")
            : setName("Tahir Rafiq")
        }
        color={theme.primary}
      />
      <Button
        title="Toggle Theme"
        onPress={toggleTheme}
        color={theme.secondary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  testStyle: {
    fontSize: 70,
  },
});
