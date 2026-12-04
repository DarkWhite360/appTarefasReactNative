import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useState, useEffect } from "react";
import api from "../../service/api.js";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";


export default function ListarTarefas({ navigation }) {

    const [tarefas, setTarefas] = useState([]);


    const buscarTarefa = async () => {
        try {

            const resposta = await api.get("/tarefas");

            setTarefas(resposta.data);
            console.log(resposta.data);
        } catch (error) {
            console.log("Erro ao buscar serviço: " + (error.response?.data?.mensagem || error.message));
        } finally {
            console.log("Busca de tarefas finalizada.");
        }
    }

    const excluirTarefa = async (id) => {
        try {

            const resposta = await api.delete(`/tarefas/${id}`);

            console.log(resposta.data.mensagem);

            // Remove a tarefa da lista sem precisar buscar novamente
            setTarefas((tarefasAtuais) =>
                tarefasAtuais.filter((item) => item.id !== id)
            );

        } catch (error) {

            console.log(
                "Erro ao excluir tarefa:",
                error.response?.data?.mensagem || error.message
            );

        }
    };

    const confirmarExclusao = (id) => {
        const confirmar = window.confirm(
            "Tem certeza que deseja excluir esta tarefa?"
        );

        if (confirmar) {
            excluirTarefa(id);
        }
    };

    useFocusEffect(
        useCallback(() => {
            buscarTarefa();
        }, [])
    );

    return (
        <View style={estilo.container}>
            <View style={estilo.todo}>
                <View style={estilo.topo}>
                    <Text style={estilo.textoTopo}>Gerenciador de Tarefas</Text>
                    <TouchableOpacity style={estilo.botaoCadastrar}
                        onPress={() => navigation.navigate('CadastrarTarefa')}>
                        <Text style={estilo.textoBotao}>+ Nova Tarefa</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={estilo.listaTarefas}>
                    {
                        tarefas.map((item) => (
                            <View key={item.id} style={estilo.itemLista}>
                                <Text style={estilo.titulo}> {item.titulo}</Text>
                                <Text style={estilo.responsavel}>Responsavel: {item.responsavel?.nome || ''}</Text>
                                <View>
                                    <Text style={estilo.status}>Status: {item.status}</Text>
                                </View>
                                <View style={estilo.acoes}>
                                    <TouchableOpacity style={estilo.botaoVerMais} onPress={() => navigation.navigate('ListarTarefa', { item })}>
                                        <Text style={estilo.textoBotao}>Ver Mais</Text>
                                    </TouchableOpacity >
                                    <TouchableOpacity style={estilo.botaoEditar} onPress={() => navigation.navigate('EditarTarefa', { item })}>
                                        <Text style={estilo.textoBotao}>Editar</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={estilo.botaoExcluir} onPress={() => confirmarExclusao(item.id)}>
                                        <Text style={estilo.textoBotao}>Excluir</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>

                        ))
                    }

                </ScrollView>
            </View>
        </View>
    )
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

    listaTarefas: {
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

    responsavel: {
        fontSize: 14,
        color: '#555555',
        marginBottom: 5,
    },

    status: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333333',
        marginBottom: 10,
    },

    acoes: {
        width: '100%',
        minHeight: 45,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 5,
        gap: 8,
    },

    botaoVerMais: {
        flex: 1,
        height: 38,
        backgroundColor: '#2563eb',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },

    botaoEditar: {
        flex: 1,
        height: 38,
        backgroundColor: '#16a34a',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },

    botaoExcluir: {
        flex: 1,
        height: 38,
        backgroundColor: '#dc2626',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    botaoCadastrar: {
        flex: 1,
        height: 38,
        width: 130,
        marginBottom: 10,
        backgroundColor: '#190d75',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoBotao: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
});