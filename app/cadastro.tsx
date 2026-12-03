import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";
import { cadastrarUsuario, emailExiste } from "../database/database";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);

  // CONSULTA A API DO VIACEP PARA PREENCHER O ENDERECO
  async function buscarCep(valor: string) {
    const numeros = valor.replace(/\D/g, "");
    setCep(numeros);
    if (numeros.length != 8) return;

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${numeros}/json/`);
      const dados = await resposta.json();
      if (dados.erro) {
        setMensagem("CEP não encontrado.");
        setSucesso(false);
        return;
      }
      setEndereco(`${dados.logradouro}, ${dados.bairro}`);
      setCidade(dados.localidade);
      setUf(dados.uf);
      setMensagem("");
    } catch {
      setMensagem("Erro ao consultar o CEP. Verifique a internet.");
      setSucesso(false);
    }
  }

  async function cadastrar() {
    if (nome == "" || email == "" || senha == "" || cep == "") {
      setMensagem("Preencha todos os campos.");
      setSucesso(false);
      return;
    }
    if (senha.length < 4) {
      setMensagem("A senha precisa ter pelo menos 4 caracteres.");
      setSucesso(false);
      return;
    }
    const emailLimpo = email.trim().toLowerCase();
    if (await emailExiste(emailLimpo)) {
      setMensagem("Este e-mail já está cadastrado.");
      setSucesso(false);
      return;
    }

    await cadastrarUsuario({ nome, email: emailLimpo, senha, cep, endereco, cidade, uf });
    setMensagem("Cadastro realizado! Faça o login.");
    setSucesso(true);
    setTimeout(() => router.back(), 1500);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Criar conta</Text>

      <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
      <TextInput style={styles.input} placeholder="E-mail" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />
      <TextInput style={styles.input} placeholder="CEP (só números)" keyboardType="numeric" maxLength={8} value={cep} onChangeText={buscarCep} />

      {/* PREENCHIDOS AUTOMATICAMENTE PELA API DO VIACEP */}
      <TextInput style={[styles.input, styles.inputApi]} placeholder="Endereço" value={endereco} editable={false} />
      <View style={styles.linha}>
        <TextInput style={[styles.input, styles.inputApi, { flex: 1 }]} placeholder="Cidade" value={cidade} editable={false} />
        <TextInput style={[styles.input, styles.inputApi, { width: 70 }]} placeholder="UF" value={uf} editable={false} />
      </View>

      {mensagem != "" && <Text style={sucesso ? styles.ok : styles.erro}>{mensagem}</Text>}

      <TouchableOpacity style={styles.botao} onPress={cadastrar}>
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24, gap: 12 },
  titulo: { fontSize: 26, fontWeight: 700, color: "#111", marginBottom: 8 },
  input: { backgroundColor: "#d9d8d8", borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, fontSize: 16 },
  inputApi: { backgroundColor: "#ececec", color: "#444" },
  linha: { flexDirection: "row", gap: 12 },
  botao: { backgroundColor: "#f50505", borderRadius: 12, paddingVertical: 14, alignItems: "center", marginTop: 8 },
  textoBotao: { color: "#fff", fontSize: 18, fontWeight: 700 },
  erro: { color: "#f50505", fontSize: 15, fontWeight: 600 },
  ok: { color: "#0a8a2a", fontSize: 15, fontWeight: 600 },
});
