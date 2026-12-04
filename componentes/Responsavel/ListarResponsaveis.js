
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import React, { useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import api from "../../service/api.js";

export default function ListarResponsaveis({ navigation }) {

    const [responsaveis, setResponsaveis] = useState([]);

    const buscarResponsavel = async () => {
        try {
            const resposta = await api.get("/responsaveis");
            setResponsaveis(resposta.data);
            console.log(resposta.data);
        } catch (error) {
            console.log(
                "Erro ao buscar responsáveis:",
                error.response?.data?.mensagem || error.message
            );
        }
    };

    useFocusEffect(
        useCallback(() => {
            buscarResponsavel();
        }, [])
    );

    const excluirResponsavel = async (id) => {
        try {
            const resposta = await api.delete(`/responsaveis/${id}`);

            console.log(resposta.data.mensagem);

            setResponsaveis((responsaveisAtuais) =>
                responsaveisAtuais.filter((item) => item.id !== id)
            );

        } catch (error) {
            console.log(
                "Erro ao excluir responsável:",
                error.response?.data?.mensagem || error.message
            );
        }
    };

    const confirmarExclusao = (id) => {
        const confirmar = window.confirm(
            "Tem certeza que deseja excluir este responsável?"
        );

        if (confirmar) {
            excluirResponsavel(id);
        }
    };

    return (
        <View style={estilo.container}>

            <View style={estilo.topo}>
                <View style={estilo.conteudoTopo}>
                    <View>
                        <Text style={estilo.textoTopo}>Responsáveis</Text>
                        <Text style={estilo.subtituloTopo}> Gerencie os responsáveis cadastrados </Text>
                    </View>

                    <View style={estilo.contador}>
                        <Ionicons name="people-outline" size={17} color="#ffffff" />
                        <Text style={estilo.textoContador}> {responsaveis.length} </Text>
                    </View>
                </View>
            </View>

            <ScrollView contentContainerStyle={estilo.listaResponsavel} showsVerticalScrollIndicator={false}>

                <TouchableOpacity style={estilo.botaoCadastrar}
                    onPress={() => navigation.navigate('CadastrarResponsavel')}
                >
                    <Ionicons name="add-circle-outline" size={20} color="#ffffff" />
                    <Text style={estilo.textoBotaoCadastrar}> Novo Responsável </Text>
                </TouchableOpacity>

                {responsaveis.length === 0 ? (

                    <View style={estilo.estadoVazio}>
                        <Ionicons name="people-outline" size={48} color="#94a3b8" />
                        <Text style={estilo.tituloVazio}> Nenhum responsável encontrado </Text>
                        <Text style={estilo.textoVazio}> Cadastre um novo responsável para começar. </Text>
                    </View>

                ) : (

                    responsaveis.map((item) => (

                        <View key={item.id} style={estilo.itemLista}>

                            <View style={estilo.cabecalhoCard}>
                                <View style={estilo.iconeResponsavel}>
                                    <Ionicons name="person-outline" size={25} color="#2563eb" />
                                </View>

                                <View style={estilo.dadosPrincipais}>
                                    <Text style={estilo.nomeResponsavel}>{item.nome}</Text>
                                    <Text style={estilo.identificador}>Responsável #{item.id}</Text>
                                </View>
                            </View>

                            <View style={estilo.divisor} />

                            <View style={estilo.informacao}>
                                <Ionicons name="business-outline" size={17} color="#64748b"/>
                                <View style={estilo.conteudoInformacao}>
                                    <Text style={estilo.rotuloInformacao}>Departamento</Text>
                                    <Text style={estilo.valorInformacao}>{item.departamento || "Não informado"}</Text>
                                </View>
                            </View>

                            <View style={estilo.informacao}>
                                <Ionicons name="briefcase-outline" size={17} color="#64748b"/>
                                <View style={estilo.conteudoInformacao}>
                                    <Text style={estilo.rotuloInformacao}> Cargo </Text>
                                    <Text style={estilo.valorInformacao}> {item.cargo || "Não informado"} </Text>
                                </View>
                            </View>

                            <View style={estilo.acoes}>

                                <TouchableOpacity style={estilo.botaoVerMais}
                                    onPress={() => navigation.navigate('ListarResponsavel', { item })}
                                >
                                    <Ionicons name="eye-outline" size={17} color="#ffffff" />
                                    <Text style={estilo.textoAcao}>Ver</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={estilo.botaoEditar}
                                    onPress={() => navigation.navigate('EditarResponsavel', { item })}
                                >
                                    <Ionicons name="create-outline" size={17} color="#ffffff" />
                                    <Text style={estilo.textoAcao}>Editar</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={estilo.botaoExcluir}
                                    onPress={() => confirmarExclusao(item.id)}
                                >
                                    <Ionicons name="trash-outline" size={17} color="#ffffff" />
                                    <Text style={estilo.textoAcao}>Excluir</Text>
                                </TouchableOpacity>

                            </View>

                        </View>

                    ))

                )}

            </ScrollView>

        </View>
    );
}

const estilo = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#f2f4f7',
    },

    topo: {
        width: '100%',
        minHeight: 105,
        backgroundColor: '#2563eb',
        justifyContent: 'center',
        paddingHorizontal: 22,
        paddingVertical: 18,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.15,
        shadowRadius: 3,
    },

    conteudoTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    textoTopo: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: 'bold',
    },

    subtituloTopo: {
        color: '#dbeafe',
        fontSize: 13,
        marginTop: 4,
    },

    contador: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#1d4ed8',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
    },

    textoContador: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold',
    },

    listaResponsavel: {
        width: '100%',
        paddingVertical: 18,
        paddingHorizontal: 15,
        alignItems: 'center',
    },

    botaoCadastrar: {
        width: '100%',
        maxWidth: 600,
        height: 48,
        backgroundColor: '#190d75',
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginBottom: 18,
    },

    textoBotaoCadastrar: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },

    itemLista: {
        width: '100%',
        maxWidth: 600,
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 17,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },

    cabecalhoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    iconeResponsavel: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#dbeafe',
        justifyContent: 'center',
        alignItems: 'center',
    },

    dadosPrincipais: {
        flex: 1,
    },

    nomeResponsavel: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#1e293b',
    },

    identificador: {
        fontSize: 12,
        color: '#94a3b8',
        marginTop: 3,
    },

    divisor: {
        height: 1,
        backgroundColor: '#e2e8f0',
        marginVertical: 15,
    },

    informacao: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 12,
    },

    conteudoInformacao: {
        flex: 1,
    },

    rotuloInformacao: {
        fontSize: 11,
        color: '#94a3b8',
        marginBottom: 2,
    },

    valorInformacao: {
        fontSize: 14,
        color: '#334155',
        fontWeight: '600',
    },

    acoes: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 8,
        marginTop: 7,
    },

    botaoVerMais: {
        flex: 1,
        height: 39,
        backgroundColor: '#2563eb',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },

    botaoEditar: {
        flex: 1,
        height: 39,
        backgroundColor: '#16a34a',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },

    botaoExcluir: {
        flex: 1,
        height: 39,
        backgroundColor: '#dc2626',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },

    textoAcao: {
        color: '#ffffff',
        fontSize: 13,
        fontWeight: '600',
    },

    estadoVazio: {
        width: '100%',
        maxWidth: 600,
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 35,
        alignItems: 'center',
        marginTop: 5,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },

    tituloVazio: {
        color: '#334155',
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 12,
        textAlign: 'center',
    },

    textoVazio: {
        color: '#94a3b8',
        fontSize: 13,
        marginTop: 6,
        textAlign: 'center',
    },

});
