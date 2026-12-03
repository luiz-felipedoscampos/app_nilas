import { View, Text, Image, StyleSheet, ScrollView, Dimensions } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { arrayProdutos } from "../../data/arrayProdutos";

// LARGURA DA TELA MENOS AS MARGENS (16 DE CADA LADO)
const tamanhoImagem = Dimensions.get("window").width - 32;

export default function DetalheProduto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const produto = arrayProdutos.find((item) => item.id == Number(id));

  if (!produto) {
    return <Text style={styles.titulo}>Produto não encontrado.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={produto.imagem} style={styles.imagem} resizeMode="cover" />
      <Text style={styles.titulo}>{produto.titulo}</Text>
      <Text style={styles.preco}>{produto.preco}</Text>
      <Text style={styles.descricao}>{produto.descricao}</Text>
      <View style={styles.caixa}>
        <Text style={styles.subtitulo}>Composição</Text>
        <Text style={styles.descricao}>{produto.composicao}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  imagem: { width: tamanhoImagem, height: tamanhoImagem, borderRadius: 12, alignSelf: "center" },
  titulo: { fontSize: 26, fontWeight: 700, color: "#111" },
  preco: { fontSize: 22, fontWeight: 600, color: "#f50505" },
  descricao: { fontSize: 16, fontWeight: 500, color: "#111" },
  caixa: { backgroundColor: "#d9d8d8", borderRadius: 12, padding: 16, gap: 6 },
  subtitulo: { fontSize: 18, fontWeight: 700, color: "#111" },
});
