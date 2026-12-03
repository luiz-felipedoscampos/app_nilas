import { Stack } from "expo-router";
export default function RootLayout(){
    return (
        <Stack>
            <Stack.Screen name='index' options={{title:"NilasLab"}}/>
            <Stack.Screen name='login' options={{title:"Login"}}/>
            <Stack.Screen name='cadastro' options={{title:"Cadastro"}}/>
            <Stack.Screen name='lista' options={{title:"Produtos", headerBackVisible:false}}/>
            <Stack.Screen name='produto/[id]' options={{title:"Detalhe Produto"}}/>
        </Stack>
    )
}
