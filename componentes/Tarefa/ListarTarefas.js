import { useState, useCallback } from "react";
import {View,Text,TouchableOpacity,StyleSheet,ScrollView} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import api from "../../service/api.js";

export default function ListarTarefas({ navigation }) {

    const [tarefas, setTarefas] = useState([]);

    const buscarTarefa = async () => {
        try {
            const resposta = await api.get("/tarefas");

            setTarefas(resposta.data);
            console.log(resposta.data);

        } catch (error) {
            console.log(
                "Erro ao buscar serviço:",
                error.response?.data?.mensagem || error.message
            );
        }
    };

    const excluirTarefa = async (id) => {
        try {
            const resposta = await api.delete(`/tarefas/${id}`);

            console.log(resposta.data.mensagem);

            setTarefas((tarefasAtuais) => tarefasAtuais.filter((item) => item.id !== id));

        } catch (error) {
            console.log("Erro ao excluir tarefa:", error.response?.data?.mensagem || error.message);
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

    const coresStatus = {
        PENDENTE: {
            fundo: "#fef3c7",
            texto: "#92400e",
            rotulo: "Pendente"
        },
        EM_ANDAMENTO: {
            fundo: "#dbeafe",
            texto: "#1d4ed8",
            rotulo: "Em andamento"
        },
        CONCLUIDO: {
            fundo: "#dcfce7",
            texto: "#166534",
            rotulo: "Concluída"
        }
    };

    const coresPrioridade = {
        ALTA: {
            fundo: "#fee2e2",
            texto: "#b91c1c",
            rotulo: "Alta prioridade"
        },
        "MÉDIA": {
            fundo: "#fef3c7",
            texto: "#92400e",
            rotulo: "Média prioridade"
        },
        BAIXA: {
            fundo: "#dcfce7",
            texto: "#166534",
            rotulo: "Baixa prioridade"
        }
    };

    return (
        <View style={estilo.container}>

            <View style={estilo.topo}>

                <Text style={estilo.textoTopo}>Gerenciador de Tarefas</Text>

                <Text style={estilo.subtituloTopo}>Organize e acompanhe suas atividades</Text>

                <View style={estilo.resumoTopo}>

                    <View>
                        <Text style={estilo.quantidade}>{tarefas.length}</Text>

                        <Text style={estilo.textoQuantidade}>Tarefas cadastradas</Text>
                    </View>

                    <TouchableOpacity style={estilo.botaoCadastrar} onPress={() => navigation.navigate('CadastrarTarefa')}>
                        <Ionicons name="add" size={21} color="#2563eb"/>

                        <Text style={estilo.textoBotaoCadastrar}> Nova tarefa </Text>
                    </TouchableOpacity>

                </View>

            </View>

            

            <ScrollView contentContainerStyle={estilo.listaTarefas} showsVerticalScrollIndicator={false}>

                <View style={estilo.cabecalhoLista}>
                    <Text style={estilo.tituloLista}>Suas atividades</Text>

                    <Text style={estilo.contadorLista}>{tarefas.length} registros</Text>
                </View>

                {tarefas.length === 0 ? (

                    <View style={estilo.listaVazia}>

                        <Ionicons name="clipboard-outline" size={55} color="#94a3b8"/>
                        <Text style={estilo.textoVazio}> Nenhuma tarefa cadastrada </Text>
                        <Text style={estilo.subtextoVazio}> Suas novas tarefas aparecerão aqui. </Text>

                    </View>

                ) : (

                    tarefas.map((item) => {

                        const statusInfo = coresStatus[item.status] || {
                            fundo: "#e5e7eb",
                            texto: "#374151",
                            rotulo: item.status || "Não informado"
                        };

                        const prioridadeInfo = coresPrioridade[item.prioridade] || {
                            fundo: "#e5e7eb",
                            texto: "#374151",
                            rotulo: item.prioridade || "Não informada"
                        };

                        return (

                            <View key={item.id} style={estilo.itemLista}>

                                <View style={estilo.cabecalhoTarefa}>

                                    <View style={estilo.identificacaoTarefa}>
                                        <Text style={estilo.titulo}> {item.titulo} </Text>
                                        <Text style={estilo.idTarefa}> Tarefa #{item.id}</Text>
                                    </View>

                                    <View style={[estilo.badgeStatus,{ backgroundColor: statusInfo.fundo }]}>
                                        <Text style={[estilo.textoBadge, { color: statusInfo.texto }]}>{statusInfo.rotulo}</Text>
                                    </View>

                                </View>

                                <View style={estilo.informacaoResponsavel}>

                                    <Ionicons name="person-outline" size={17} color="#64748b"/>

                                    <Text style={estilo.textoResponsavel}> {item.responsavel?.nome || "Sem responsável"} </Text>

                                </View>

                                <View style={estilo.rodapeCartao}>

                                    <View style={[estilo.badgePrioridade,{ backgroundColor: prioridadeInfo.fundo }]}>
                                        <Text style={[estilo.textoBadge, { color: prioridadeInfo.texto }]}> {prioridadeInfo.rotulo} </Text>
                                    </View>

                                </View>

                                <View style={estilo.divisor} />

                                <View style={estilo.acoes}>

                                    <TouchableOpacity style={estilo.botaoVerMais} onPress={() =>navigation.navigate('ListarTarefa',{ item })}>
                                        <Ionicons name="eye-outline" size={18} color="#2563eb"/>
                                        <Text style={estilo.textoVerMais}> Ver </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={estilo.botaoEditar} onPress={() =>navigation.navigate( 'EditarTarefa',{ item })}>
                                        <Ionicons name="create-outline" size={18} color="#16a34a"/>
                                        <Text style={estilo.textoEditar}> Editar </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={estilo.botaoExcluir} onPress={() => confirmarExclusao(item.id)}>
                                        <Ionicons name="trash-outline" size={18} color="#dc2626"/>
                                        <Text style={estilo.textoExcluir}> Excluir </Text>
                                    </TouchableOpacity>

                                </View>

                            </View>
                        );
                    })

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
        backgroundColor: '#2563eb',
        paddingHorizontal: 20,
        paddingTop: 25,
        paddingBottom: 25,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.15,
        shadowRadius: 5,
    },

    textoTopo: {
        color: '#ffffff',
        fontSize: 23,
        fontWeight: 'bold',
    },

    subtituloTopo: {
        color: '#dbeafe',
        fontSize: 14,
        marginTop: 5,
    },

    resumoTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 22,
    },

    quantidade: {
        color: '#ffffff',
        fontSize: 30,
        fontWeight: 'bold',
    },

    textoQuantidade: {
        color: '#dbeafe',
        fontSize: 12,
    },

    botaoCadastrar: {
        height: 43,
        paddingHorizontal: 13,
        backgroundColor: '#ffffff',
        borderRadius: 9,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },

    textoBotaoCadastrar: {
        color: '#2563eb',
        fontSize: 14,
        fontWeight: 'bold',
    },

    listaTarefas: {
        paddingHorizontal: 15,
        paddingTop: 22,
        paddingBottom: 30,
    },

    cabecalhoLista: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },

    tituloLista: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222222',
    },

    contadorLista: {
        fontSize: 12,
        color: '#64748b',
    },

    itemLista: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 16,
        marginBottom: 13,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.07,
        shadowRadius: 4,
    },

    cabecalhoTarefa: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 8,
    },

    identificacaoTarefa: {
        flex: 1,
    },

    titulo: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: 5,
    },

    idTarefa: {
        fontSize: 11,
        color: '#94a3b8',
    },

    badgeStatus: {
        paddingHorizontal: 9,
        paddingVertical: 6,
        borderRadius: 7,
    },

    textoBadge: {
        fontSize: 11,
        fontWeight: 'bold',
    },

    informacaoResponsavel: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        gap: 8,
    },

    textoResponsavel: {
        fontSize: 13,
        color: '#64748b',
    },

    rodapeCartao: {
        flexDirection: 'row',
        marginTop: 13,
    },

    badgePrioridade: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 7,
    },

    divisor: {
        height: 1,
        backgroundColor: '#eeeeee',
        marginTop: 15,
        marginBottom: 10,
    },

    acoes: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },

    botaoVerMais: {
        flex: 1,
        height: 38,
        backgroundColor: '#eff6ff',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },

    botaoEditar: {
        flex: 1,
        height: 38,
        backgroundColor: '#dcfce7',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },

    botaoExcluir: {
        flex: 1,
        height: 38,
        backgroundColor: '#fee2e2',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5,
    },

    textoVerMais: {
        color: '#2563eb',
        fontSize: 12,
        fontWeight: 'bold',
    },

    textoEditar: {
        color: '#16a34a',
        fontSize: 12,
        fontWeight: 'bold',
    },

    textoExcluir: {
        color: '#dc2626',
        fontSize: 12,
        fontWeight: 'bold',
    },

    listaVazia: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 35,
        marginTop: 10,
    },

    textoVazio: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#334155',
        marginTop: 12,
    },

    subtextoVazio: {
        fontSize: 13,
        color: '#94a3b8',
        marginTop: 5,
        textAlign: 'center',
    },

});
