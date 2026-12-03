import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { router } from "expo-router";
import { fazerLogin } from "../database/database";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  async function entrar() {
    if (email == "" || senha == "") {
      setMensagem("Preencha o e-mail e a senha.");
      return;
    }
    const usuario = await fazerLogin(email.trim().toLowerCase(), senha);
    if (usuario) {
      setMensagem("");
      router.replace({ pathname: "/lista", params: { nome: usuario.nome } });
    } else {
      setMensagem("E-mail ou senha incorretos.");
    }
  }

  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/logo.png")} style={styles.logo} />
      <Text style={styles.titulo}>Entrar</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      {mensagem != "" && <Text style={styles.erro}>{mensagem}</Text>}

      <TouchableOpacity style={styles.botao} onPress={entrar}>
        <Text style={styles.textoBotao}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/cadastro")}>
        <Text style={styles.link}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 12 },
  logo: { width: 260, height: 82, borderRadius: 12, alignSelf: "center", marginBottom: 8 },
  titulo: { fontSize: 26, fontWeight: 700, color: "#111", marginBottom: 8 },
  input: { backgroundColor: "#d9d8d8", borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, fontSize: 16 },
  botao: { backgroundColor: "#f50505", borderRadius: 12, paddingVertical: 14, alignItems: "center", marginTop: 8 },
  textoBotao: { color: "#fff", fontSize: 18, fontWeight: 700 },
  link: { color: "#111", fontSize: 15, textAlign: "center", marginTop: 8, textDecorationLine: "underline" },
  erro: { color: "#f50505", fontSize: 15, fontWeight: 600 },
});
