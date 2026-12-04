import { Text, View, StyleSheet, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import api from "../../service/api";

function Home() {

    const [tarefas, setTarefas] = useState([]);

    const buscarTarefa = async () => {
        try {
            const resposta = await api.get("/tarefas");
            setTarefas(resposta.data);

        } catch (error) {
            console.log("Erro ao buscar tarefas:", error.response?.data?.mensagem || error.message);
        } finally {
            console.log("Busca de tarefas finalizada!");
        }
    };

    useEffect(() => {
        buscarTarefa();
    }, []);

    const filtroEmAndamento = tarefas.filter(
        (item) => item.status === "EM_ANDAMENTO"
    );

    const filtroConcluido = tarefas.filter(
        (item) => item.status === "CONCLUIDO"
    );

    const filtroPendente = tarefas.filter(
        (item) => item.status === "PENDENTE"
    );

    const renderizarSecao = (titulo, lista, cor, icone, mensagem) => (

        <View style={styles.secaoTarefas}>

            <View style={styles.cabecalhoSecao}>
                <View style={styles.identificacaoSecao}>
                    <View style={[styles.indicadorSecao, { backgroundColor: cor }]} />
                    <Ionicons name={icone} size={19} color={cor} />
                    <Text style={styles.tituloSecao}>{titulo}</Text>
                </View>

                <View style={[styles.contadorSecao, { backgroundColor: `${cor}20` }]}>
                    <Text style={[styles.textoContador, { color: cor }]}> {lista.length} </Text>
                </View>
            </View>

            {lista.length === 0 ? (

                <View style={styles.estadoVazio}>
                    <Text style={styles.textoVazio}> {mensagem} </Text>
                </View>

            ) : (

                lista.map((item) => (

                    <View key={item.id} style={styles.itemTarefa}>

                        <View style={styles.iconeTarefa}>
                            <Ionicons name="document-text-outline" size={19} color={cor} />
                        </View>

                        <View style={styles.dadosTarefa}>
                            <Text style={styles.tituloTarefa}> {item.titulo} </Text>

                            <Text style={styles.identificadorTarefa}> Tarefa #{item.id} </Text>
                        </View>

                        <Ionicons name="chevron-forward" size={18} color="#94a3b8"/>

                    </View>

                ))

            )}

        </View>
    );

    return (

        <SafeAreaView style={styles.container}>

            <View style={styles.topo}>
                <View>
                    <Text style={styles.textoTopo}>Dashboard</Text>
                    <Text style={styles.subtituloTopo}>Acompanhe o andamento das suas tarefas </Text>
                </View>

                <View style={styles.iconeTopo}>
                    <Ionicons name="grid-outline" size={24} color="#ffffff"/>
                </View>
            </View>

            <ScrollView style={styles.scroll} contentContainerStyle={styles.conteudo} showsVerticalScrollIndicator={false}>

                <View style={styles.dashboard}>

                    <View style={styles.tituloDashboard}>
                        <Text style={styles.tituloPrincipal}> Visão geral </Text>

                        <Text style={styles.descricaoDashboard}> Resumo das atividades cadastradas no sistema.</Text>
                    </View>

                    <View style={styles.metricas}>

                        <View style={styles.cabecalhoMetricas}>
                            <Ionicons name="stats-chart-outline" size={20} color="#2563eb"/>
                            <Text style={styles.tituloMetricas}> Métricas de tarefas </Text>
                        </View>

                        <View style={styles.cardContainer}>

                            <View style={[styles.card, styles.cardTotal]}>
                                <View style={styles.iconeCard}>
                                    <Ionicons name="clipboard-outline" size={21} color="#2563eb"/>
                                </View>

                                <Text style={styles.label}> Atribuídas </Text>

                                <Text style={[styles.resultado, { color: "#2563eb" }]}> {tarefas.length} </Text>
                            </View>

                            <View style={[styles.card, styles.cardConcluido]}>
                                <View style={styles.iconeCard}>
                                    <Ionicons name="checkmark-circle-outline" size={21} color="#16a34a" />
                                </View>

                                <Text style={styles.label}> Concluídas </Text>

                                <Text style={[styles.resultado, { color: "#16a34a" }]}> {filtroConcluido.length} </Text>
                            </View>

                            <View style={[styles.card, styles.cardPendente]}>
                                <View style={styles.iconeCard}>
                                    <Ionicons name="time-outline" size={21} color="#d97706" />
                                </View>

                                <Text style={styles.label}> Pendentes </Text>

                                <Text style={[styles.resultado, { color: "#d97706" }]}> {filtroPendente.length} </Text>
                            </View>

                            <View style={[styles.card, styles.cardEmAndamento]}>
                                <View style={styles.iconeCard}>
                                    <Ionicons name="sync-outline" size={21} color="#2563eb" />
                                </View>

                                <Text style={styles.label}> Em andamento </Text>

                                <Text style={[styles.resultado, { color: "#2563eb" }]}> {filtroEmAndamento.length} </Text>
                            </View>

                        </View>

                    </View>

                    <View style={styles.secaoLista}>

                        <View style={styles.tituloLista}>
                            <Text style={styles.tituloPrincipal}> Acompanhamento </Text>

                            <Text style={styles.descricaoDashboard}> Consulte suas tarefas por situação.</Text>
                        </View>

                        {renderizarSecao(
                            "Em andamento",
                            filtroEmAndamento,
                            "#2563eb",
                            "sync-outline",
                            "Nenhuma tarefa em andamento."
                        )}

                        {renderizarSecao(
                            "Concluídas",
                            filtroConcluido,
                            "#16a34a",
                            "checkmark-circle-outline",
                            "Nenhuma tarefa concluída."
                        )}

                        {renderizarSecao(
                            "Pendentes",
                            filtroPendente,
                            "#d97706",
                            "time-outline",
                            "Nenhuma tarefa pendente."
                        )}

                    </View>

                </View>

            </ScrollView>

        </SafeAreaView>

    );
}

export default Home;

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#f2f4f7",
    },

    topo: {
        width: "100%",
        minHeight: 100,
        backgroundColor: "#2563eb",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 22,
        paddingVertical: 18,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
    },

    textoTopo: {
        color: "#ffffff",
        fontSize: 23,
        fontWeight: "bold",
    },

    subtituloTopo: {
        color: "#dbeafe",
        fontSize: 13,
        marginTop: 5,
    },

    iconeTopo: {
        width: 43,
        height: 43,
        borderRadius: 12,
        backgroundColor: "#1d4ed8",
        justifyContent: "center",
        alignItems: "center",
    },

    scroll: {
        flex: 1,
    },

    conteudo: {
        flexGrow: 1,
        padding: 16,
        alignItems: "center",
    },

    dashboard: {
        width: "100%",
        maxWidth: 750,
    },

    tituloDashboard: {
        marginBottom: 16,
    },

    tituloPrincipal: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#1e293b",
    },

    descricaoDashboard: {
        color: "#64748b",
        fontSize: 13,
        marginTop: 5,
    },

    metricas: {
        width: "100%",
        backgroundColor: "#ffffff",
        borderRadius: 14,
        padding: 17,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#e2e8f0",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },

    cabecalhoMetricas: {
        flexDirection: "row",
        alignItems: "center",
        gap: 9,
        marginBottom: 16,
    },

    tituloMetricas: {
        color: "#1e293b",
        fontSize: 16,
        fontWeight: "bold",
    },

    cardContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 10,
    },

    card: {
        width: "48%",
        minHeight: 135,
        borderRadius: 12,
        padding: 13,
        borderWidth: 1,
        justifyContent: "space-between",
    },

    cardTotal: {
        backgroundColor: "#eff6ff",
        borderColor: "#bfdbfe",
    },

    cardConcluido: {
        backgroundColor: "#f0fdf4",
        borderColor: "#bbf7d0",
    },

    cardPendente: {
        backgroundColor: "#fffbeb",
        borderColor: "#fde68a",
    },

    cardEmAndamento: {
        backgroundColor: "#eff6ff",
        borderColor: "#bfdbfe",
    },

    iconeCard: {
        width: 35,
        height: 35,
        borderRadius: 10,
        backgroundColor: "#ffffff",
        justifyContent: "center",
        alignItems: "center",
    },

    label: {
        color: "#64748b",
        fontSize: 13,
        fontWeight: "600",
        marginTop: 9,
    },

    resultado: {
        fontSize: 27,
        fontWeight: "bold",
        marginTop: 3,
    },

    secaoLista: {
        width: "100%",
    },

    tituloLista: {
        marginBottom: 10,
    },

    secaoTarefas: {
        width: "100%",
        backgroundColor: "#ffffff",
        borderRadius: 13,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#e2e8f0",
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 3,
    },

    cabecalhoSecao: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 13,
    },

    identificacaoSecao: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        flex: 1,
    },

    indicadorSecao: {
        width: 4,
        height: 23,
        borderRadius: 4,
    },

    tituloSecao: {
        color: "#1e293b",
        fontSize: 15,
        fontWeight: "bold",
    },

    contadorSecao: {
        minWidth: 29,
        height: 29,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 7,
    },

    textoContador: {
        fontSize: 13,
        fontWeight: "bold",
    },

    itemTarefa: {
        width: "100%",
        backgroundColor: "#f8fafc",
        borderRadius: 9,
        padding: 12,
        marginBottom: 8,
        flexDirection: "row",
        alignItems: "center",
        gap: 11,
        borderWidth: 1,
        borderColor: "#e2e8f0",
    },

    iconeTarefa: {
        width: 36,
        height: 36,
        borderRadius: 9,
        backgroundColor: "#ffffff",
        justifyContent: "center",
        alignItems: "center",
    },

    dadosTarefa: {
        flex: 1,
    },

    tituloTarefa: {
        fontSize: 14,
        fontWeight: "600",
        color: "#334155",
    },

    identificadorTarefa: {
        fontSize: 11,
        color: "#94a3b8",
        marginTop: 3,
    },

    estadoVazio: {
        backgroundColor: "#f8fafc",
        borderRadius: 9,
        padding: 16,
        alignItems: "center",
    },

    textoVazio: {
        fontSize: 13,
        color: "#94a3b8",
    },

});
