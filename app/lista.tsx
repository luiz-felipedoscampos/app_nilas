import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { arrayProdutos } from "../data/arrayProdutos";
import ProdutoCard from "../components/produtoCard";

export default function Lista() {
  const { nome } = useLocalSearchParams<{ nome: string }>();

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <Text style={styles.ola}>Olá, {nome}!</Text>
        <TouchableOpacity onPress={() => router.replace("/login")}>
          <Text style={styles.sair}>Sair</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={arrayProdutos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProdutoCard produto={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topo: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingTop: 12 },
  ola: { fontSize: 18, fontWeight: 700, color: "#111" },
  sair: { fontSize: 16, fontWeight: 600, color: "#f50505" },
});
