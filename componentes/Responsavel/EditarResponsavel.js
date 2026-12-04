import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { Picker } from "@react-native-picker/picker";
import api from "../../service/api";

function EditarResponsavel({ route, navigation }) {

    const itemRota = route.params.item;
    const id = itemRota.id;

    const [nome, setNome] = useState(itemRota.nome ?? "");
    const [email, setEmail] = useState(itemRota.email ?? "");
    const [telefone, setTelefone] = useState(itemRota.telefone ?? "");
    const [senha, setSenha] = useState("");
    const [foto, setFoto] = useState(itemRota.foto ?? "");
    const [cargo, setCargo] = useState(itemRota.cargo ?? "");
    const [status, setStatus] = useState(itemRota.status ?? "");
    const [departamento, setDepartamento] = useState(itemRota.departamento ?? "");

    const atualizar = async () => {
        try {
            const dadosResponsavel = {
                nome,
                email,
                telefone,
                foto,
                cargo,
                status,
                departamento
            };

            // Só envia a senha se o usuário informar uma nova
            if (senha.trim() !== "") {
                dadosResponsavel.senha = senha;
            }

            const resposta = await api.put(
                `/responsaveis/${id}`,
                dadosResponsavel
            );

            console.log(resposta.data.mensagem);

            navigation.goBack();

        } catch (error) {
            console.log(
                "Erro ao atualizar responsável:",
                error.response?.data?.mensagem || error.message
            );
        }
    };

    return (

        <View style={estilo.container}>
            <View style={estilo.topo}>
                <Text style={estilo.textoTopo}>Editar Responsável</Text>
            </View>

            <ScrollView>
                <View style={estilo.itemLista}>

                    <Text style={estilo.responsavel}>Nome:</Text>
                    <TextInput
                        value={nome}
                        onChangeText={setNome}
                        style={estilo.input}
                    />
                    <Text style={estilo.responsavel}>E-mail:</Text>
                    <TextInput
                        value={email}
                        onChangeText={setEmail}
                        style={estilo.input}
                    />
                    <Text style={estilo.responsavel}>Telefone</Text>
                    <TextInput
                        value={telefone}
                        onChangeText={setTelefone}
                        style={estilo.input}
                    />
                    <Text style={estilo.responsavel}>Senha</Text>
                    <TextInput
                        value={senha}
                        onChangeText={setSenha}
                        style={estilo.input}
                    />
                    <Text style={estilo.responsavel}>Foto</Text>
                    <TextInput
                        value={foto}
                        onChangeText={setFoto}
                        style={estilo.input}
                    />

                    <Text style={estilo.responsavel}>Cargo</Text>
                    <Picker
                        selectedValue={cargo}
                        onValueChange={(itemValue) => { console.log("Cargo Selecionado:", itemValue); setCargo(itemValue) }}
                        style={estilo.input}
                    >
                        <Picker.Item label="DEV_BACKEND" value="DEV_BACKEND" />
                        <Picker.Item label="DEV_FRONTEND" value="DEV_FRONTEND" />
                        <Picker.Item label="MANAGER" value="MANAGER" />
                        <Picker.Item label="QA" value="QA" />
                        <Picker.Item label="OUTRO" value="OUTRO" />
                    </Picker>

                    <Text style={estilo.responsavel}>Status</Text>
                    <Picker
                        selectedValue={status}
                        onValueChange={(itemValue) => { console.log("Status:", itemValue); setStatus(itemValue) }}
                        style={estilo.input}
                    >
                        <Picker.Item label="ATIVO" value="ATIVO" />
                        <Picker.Item label="INATIVO" value="INATIVO" />
                    </Picker>

                    <Text style={estilo.responsavel}>Departamento</Text>
                    <Picker
                        selectedValue={departamento}
                        onValueChange={(itemValue) => { console.log("Departamento:", itemValue); setDepartamento(itemValue) }}
                        style={estilo.input}
                    >
                        <Picker.Item label="TI" value="TI" />
                        <Picker.Item label="FINANCEIRO" value="FINANCEIRO" />
                        <Picker.Item label="RH" value="RH" />
                        <Picker.Item label="ADMINISTRATIVO" value="ADMINISTRATIVO" />
                        <Picker.Item label="OUTRO" value="OUTRO" />
                    </Picker>
                    
                    <View style={estilo.caixaSalvar}>
                        <TouchableOpacity style={estilo.botaoSalvar}
                            onPress={atualizar}>
                            <Text style={estilo.textoBotao}>Atualizar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

        </View>

    );

}

const estilo = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f4f7',
    },

    todo: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
    },

    topo: {
        width: '100%',
        height: 80,
        backgroundColor: '#2563eb',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 10,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.15,
        shadowRadius: 3,
    },

    textoTopo: {
        color: '#ffffff',
        fontSize: 22,
        fontWeight: 'bold',
    },
    cadastrarTarefas: {
        width: '100%',
        paddingVertical: 15,
        paddingHorizontal: 12,
        alignItems: 'center',
    },
    itemLista: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 15,
        marginBottom: 12,

        borderWidth: 1,
        borderColor: '#e0e0e0',

        elevation: 3,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },

    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 8,
    },
    acao: {
        width: '100%',
        minHeight: 45,
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 5,
    },
    botaoSalvar: {
        flex: 1,
        height: 60,
        width: 130,
        marginBottom: 10,
        backgroundColor: '#025E37',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    caixaSalvar: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10
    },
    textoBotao: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
    rotulo: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
        marginBottom: 8,
    },
    input: {
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#000000',
        borderRadius: 7,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 10,
    },
    inputDescricao: {
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#000000',
        borderRadius: 7,
        marginBottom: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 10,
    },

})

export default EditarResponsavel;