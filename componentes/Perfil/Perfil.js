
import React, { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from "react-native";
import api from "../../service/api";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

function Perfil({ navigation }) {

    const [id, setId] = useState('');
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [foto, setFoto] = useState('');
    const [cargo, setCargo] = useState('');
    const [status, setStatus] = useState('');
    const [departamento, setDepartamento] = useState('');
    const [responsavel, setResponsavel] = useState(null);

    const carregarDados = async () => {
        try {
            const usuarioStorage = await AsyncStorage.getItem('usuario');

            if (!usuarioStorage) {
                console.log("Erro ao buscar dados no Storage");
                return;
            }

            const usuario = JSON.parse(usuarioStorage);
            const user = usuario.responsavel;

            // Consulta os dados atualizados na API
            const resposta = await api.get(`/responsaveis/${user.id}`);

            console.log("RETORNO GET DO PERFIL:", resposta.data);

            // Trata as duas possíveis estruturas de retorno
            const responsavelAtualizado =
                resposta.data.responsavel ?? resposta.data;

            // Atualiza o AsyncStorage
            usuario.responsavel = responsavelAtualizado;

            await AsyncStorage.setItem(
                'usuario',
                JSON.stringify(usuario)
            );

            // Atualiza os estados da tela
            setResponsavel(responsavelAtualizado);
            setId(responsavelAtualizado.id);
            setNome(responsavelAtualizado.nome ?? '');
            setEmail(responsavelAtualizado.email ?? '');
            setTelefone(responsavelAtualizado.telefone ?? '');
            setFoto(responsavelAtualizado.foto ?? '');
            setCargo(responsavelAtualizado.cargo ?? '');
            setStatus(responsavelAtualizado.status ?? '');
            setDepartamento(responsavelAtualizado.departamento ?? '');

        } catch (error) {
            console.log(
                "Erro ao atualizar perfil:",
                error.response?.data?.mensagem || error.message
            );
        }
    };

    useFocusEffect(
        useCallback(() => {
            console.log("Perfil recebeu foco!");
            carregarDados();
        }, [])
    );

    const Informacao = ({ icone, titulo, valor }) => (
        <View style={estilo.item}>
            <View style={estilo.icone}>
                <Ionicons
                    name={icone}
                    size={23}
                    color="#2563eb"
                />
            </View>

            <View style={estilo.detalhes}>
                <Text style={estilo.rotulo}>{titulo}</Text>
                <Text style={estilo.valor}>
                    {valor || "Não informado"}
                </Text>
            </View>
        </View>
    );

    return (
        <View style={estilo.container}>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={estilo.conteudo}
            >

                {/* CABEÇALHO */}

                <View style={estilo.topo}>

                    <Text style={estilo.titulo}>
                        Meu Perfil
                    </Text>

                    <View style={estilo.fotoPerfil}>
                        {foto ? (
                            <Image
                                source={{ uri: foto }}
                                style={estilo.imagemPerfil}
                            />
                        ) : (
                            <Ionicons
                                name="person"
                                size={48}
                                color="#2563eb"
                            />
                        )}
                    </View>

                    <Text style={estilo.nome}>
                        {nome}
                    </Text>

                    <Text style={estilo.identificacao}>
                        {cargo} {cargo && departamento ? " • " : ""} {departamento}
                    </Text>

                    <View style={[
                        estilo.statusBadge,
                        status === "ATIVO"
                            ? estilo.statusAtivo
                            : estilo.statusInativo
                    ]}>
                        <View style={estilo.statusPonto} />

                        <Text style={estilo.statusTexto}>
                            {status || "Não informado"}
                        </Text>
                    </View>

                </View>

                {/* IDENTIFICAÇÃO */}

                <View style={estilo.cartao}>

                    <View style={estilo.cabecalhoCartao}>
                        <Text style={estilo.tituloSecao}>
                            Informações pessoais
                        </Text>

                        <View style={estilo.idBadge}>
                            <Text style={estilo.idTexto}>
                                ID #{id}
                            </Text>
                        </View>
                    </View>

                    <Informacao
                        icone="mail-outline"
                        titulo="E-mail"
                        valor={email}
                    />

                    <Informacao
                        icone="call-outline"
                        titulo="Telefone"
                        valor={telefone}
                    />

                    <Informacao
                        icone="business-outline"
                        titulo="Departamento"
                        valor={departamento}
                    />

                    <Informacao
                        icone="briefcase-outline"
                        titulo="Cargo"
                        valor={cargo}
                    />

                    <Informacao
                        icone="shield-checkmark-outline"
                        titulo="Situação da conta"
                        valor={status}
                    />

                </View>

                {/* AÇÕES */}

                <View style={estilo.acoes}>

                    <TouchableOpacity
                        style={estilo.botaoEditar}
                        onPress={() => navigation.navigate(
                            'EditarResponsavel',
                            { item: responsavel }
                        )}
                        disabled={!responsavel}
                    >
                        <Ionicons
                            name="create-outline"
                            size={21}
                            color="#ffffff"
                        />

                        <Text style={estilo.textoBotao}>
                            Editar perfil
                        </Text>
                    </TouchableOpacity>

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

    conteudo: {
        paddingBottom: 30,
    },

    topo: {
        width: '100%',
        backgroundColor: '#2563eb',
        alignItems: 'center',
        paddingTop: 25,
        paddingBottom: 30,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.15,
        shadowRadius: 5,
    },

    titulo: {
        color: '#ffffff',
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    fotoPerfil: {
        width: 105,
        height: 105,
        borderRadius: 55,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#dbeafe',
        marginBottom: 12,
        overflow: 'hidden',
    },

    imagemPerfil: {
        width: '100%',
        height: '100%',
    },

    nome: {
        color: '#ffffff',
        fontSize: 21,
        fontWeight: 'bold',
        textAlign: 'center',
    },

    identificacao: {
        color: '#dbeafe',
        fontSize: 14,
        marginTop: 5,
    },

    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        marginTop: 12,
    },

    statusAtivo: {
        backgroundColor: '#dcfce7',
    },

    statusInativo: {
        backgroundColor: '#fee2e2',
    },

    statusPonto: {
        width: 8,
        height: 8,
        borderRadius: 5,
        backgroundColor: '#16a34a',
        marginRight: 7,
    },

    statusTexto: {
        color: '#166534',
        fontSize: 12,
        fontWeight: 'bold',
    },

    cartao: {
        width: '92%',
        alignSelf: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 15,
        padding: 18,
        marginTop: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },

    cabecalhoCartao: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },

    tituloSecao: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#222222',
    },

    idBadge: {
        backgroundColor: '#dbeafe',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
    },

    idTexto: {
        color: '#1d4ed8',
        fontWeight: 'bold',
        fontSize: 12,
    },

    item: {
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 65,
        borderBottomWidth: 1,
        borderBottomColor: '#eeeeee',
        paddingVertical: 10,
    },

    icone: {
        width: 42,
        height: 42,
        borderRadius: 10,
        backgroundColor: '#eff6ff',
        justifyContent: 'center',
        alignItems: 'center',
    },

    detalhes: {
        flex: 1,
        marginLeft: 13,
    },

    rotulo: {
        color: '#888888',
        fontSize: 12,
        marginBottom: 4,
    },

    valor: {
        color: '#333333',
        fontSize: 15,
        fontWeight: '600',
    },

    acoes: {
        width: '92%',
        alignSelf: 'center',
        marginTop: 20,
    },

    botaoEditar: {
        width: '100%',
        height: 52,
        backgroundColor: '#16a34a',
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        elevation: 2,
    },

    textoBotao: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },

});

export default Perfil;
