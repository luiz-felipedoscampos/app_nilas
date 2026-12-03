import { usuarioType } from '../types/usuarioType'

// TENTA CARREGAR O SQLITE. SE O EXPO GO NAO TIVER O MODULO NATIVO,
// O APP USA UMA LISTA NA MEMORIA PARA NAO TRAVAR.
let SQLite: any = null
try {
    SQLite = require('expo-sqlite')
} catch (erro) {
    console.log('SQLite indisponivel neste aparelho, usando memoria.')
    SQLite = null
}

let db: any = null
const usuariosMemoria: usuarioType[] = []

async function abrirBanco() {
    if (SQLite == null) return null
    if (db == null) {
        try {
            db = await SQLite.openDatabaseAsync('nilaslab.db')
            await db.execAsync(`
                CREATE TABLE IF NOT EXISTS usuarios (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    nome TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE,
                    senha TEXT NOT NULL,
                    cep TEXT,
                    endereco TEXT,
                    cidade TEXT,
                    uf TEXT
                );
            `)
        } catch (erro) {
            console.log('Erro ao abrir o SQLite, usando memoria.')
            SQLite = null
            db = null
        }
    }
    return db
}

export async function cadastrarUsuario(usuario: usuarioType) {
    const banco = await abrirBanco()
    if (banco == null) {
        usuariosMemoria.push({ ...usuario, id: usuariosMemoria.length + 1 })
        return
    }
    await banco.runAsync(
        'INSERT INTO usuarios (nome, email, senha, cep, endereco, cidade, uf) VALUES (?, ?, ?, ?, ?, ?, ?)',
        usuario.nome, usuario.email, usuario.senha, usuario.cep, usuario.endereco, usuario.cidade, usuario.uf
    )
}

export async function emailExiste(email: string) {
    const banco = await abrirBanco()
    if (banco == null) {
        return usuariosMemoria.some((u) => u.email == email)
    }
    const resultado = await banco.getFirstAsync('SELECT * FROM usuarios WHERE email = ?', email)
    return resultado != null
}

export async function fazerLogin(email: string, senha: string): Promise<usuarioType | null> {
    const banco = await abrirBanco()
    if (banco == null) {
        return usuariosMemoria.find((u) => u.email == email && u.senha == senha) ?? null
    }
    return await banco.getFirstAsync('SELECT * FROM usuarios WHERE email = ? AND senha = ?', email, senha)
}
