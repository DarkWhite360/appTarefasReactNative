
import { useState } from "react";
import { Text, View, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

function ListarTarefa({ route }) {

    const itemRota = route.params;
    const [item] = useState(itemRota.item);

    const coresStatus = {
        PENDENTE: { fundo: "#fef3c7", texto: "#92400e", rotulo: "Pendente" },
        EM_ANDAMENTO: { fundo: "#dbeafe", texto: "#1d4ed8", rotulo: "Em andamento" },
        CONCLUIDO: { fundo: "#dcfce7", texto: "#166534", rotulo: "Concluída" }
    };

    const coresPrioridade = {
        ALTA: { fundo: "#fee2e2", texto: "#b91c1c", rotulo: "Alta" },
        "MÉDIA": { fundo: "#fef3c7", texto: "#92400e", rotulo: "Média" },
        MEDIA: { fundo: "#fef3c7", texto: "#92400e", rotulo: "Média" },
        BAIXA: { fundo: "#dcfce7", texto: "#166534", rotulo: "Baixa" }
    };

    const statusInfo = coresStatus[item.status] || {
        fundo: "#e2e8f0",
        texto: "#475569",
        rotulo: item.status || "Não informado"
    };

    const prioridadeInfo = coresPrioridade[item.prioridade] || {
        fundo: "#e2e8f0",
        texto: "#475569",
        rotulo: item.prioridade || "Não informada"
    };

    const formatarData = (data) => {
        if (!data) return "Não informada";

        const dataConvertida = new Date(data);

        if (isNaN(dataConvertida.getTime())) return data;

        return dataConvertida.toLocaleString("pt-BR");
    };

    const formatarPreco = (preco) => {
        if (preco === null || preco === undefined || preco === "") {
            return "Não informado";
        }

        return Number(preco).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    };

    return (
        <View style={estilo.container}>

            <View style={estilo.topo}>
                <View>
                    <Text style={estilo.textoTopo}>Detalhes da Tarefa</Text>
                    <Text style={estilo.subtituloTopo}>
                        Informações completas da atividade
                    </Text>
                </View>

                <View style={estilo.identificadorTopo}>
                    <Ionicons name="clipboard-outline" size={18} color="#ffffff" />
                    <Text style={estilo.textoIdentificador}>
                        #{item.id}
                    </Text>
                </View>
            </View>

            <ScrollView
                contentContainerStyle={estilo.conteudo}
                showsVerticalScrollIndicator={false}
            >

                <View style={estilo.cartaoPrincipal}>

                    <Text style={estilo.rotuloSecundario}>
                        TAREFA #{item.id}
                    </Text>

                    <Text style={estilo.titulo}>
                        {item.titulo}
                    </Text>

                    <View style={estilo.etiquetas}>

                        <View style={[
                            estilo.etiqueta,
                            { backgroundColor: statusInfo.fundo }
                        ]}>
                            <Text style={[
                                estilo.textoEtiqueta,
                                { color: statusInfo.texto }
                            ]}>
                                {statusInfo.rotulo}
                            </Text>
                        </View>

                        <View style={[
                            estilo.etiqueta,
                            { backgroundColor: prioridadeInfo.fundo }
                        ]}>
                            <Text style={[
                                estilo.textoEtiqueta,
                                { color: prioridadeInfo.texto }
                            ]}>
                                Prioridade {prioridadeInfo.rotulo}
                            </Text>
                        </View>

                    </View>

                </View>

                <View style={estilo.cartao}>

                    <View style={estilo.tituloSecao}>
                        <Ionicons name="document-text-outline" size={20} color="#2563eb" />
                        <Text style={estilo.textoTituloSecao}>Descrição</Text>
                    </View>

                    <Text style={estilo.descricao}>
                        {item.descricao || "Nenhuma descrição informada."}
                    </Text>

                    <View style={estilo.divisor} />

                    <View style={estilo.tituloSecao}>
                        <Ionicons name="chatbox-ellipses-outline" size={20} color="#2563eb" />
                        <Text style={estilo.textoTituloSecao}>Observações</Text>
                    </View>

                    <Text style={estilo.descricao}>
                        {item.observacao || "Nenhuma observação registrada."}
                    </Text>

                </View>

                <View style={estilo.cartao}>

                    <View style={estilo.tituloSecao}>
                        <Ionicons name="information-circle-outline" size={20} color="#2563eb" />
                        <Text style={estilo.textoTituloSecao}>Informações gerais</Text>
                    </View>

                    <View style={estilo.informacao}>
                        <Ionicons name="person-outline" size={19} color="#64748b" />
                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>Responsável</Text>
                            <Text style={estilo.valorInformacao}>
                                {item.responsavel?.nome || "Não informado"}
                            </Text>
                        </View>
                    </View>

                    <View style={estilo.informacao}>
                        <Ionicons name="cash-outline" size={19} color="#64748b" />
                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>Preço</Text>
                            <Text style={estilo.valorInformacao}>
                                {formatarPreco(item.preco)}
                            </Text>
                        </View>
                    </View>

                    <View style={estilo.informacao}>
                        <Ionicons name="calendar-outline" size={19} color="#64748b" />
                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>Data limite</Text>
                            <Text style={estilo.valorInformacao}>
                                {formatarData(item.dataLimite)}
                            </Text>
                        </View>
                    </View>

                </View>

                <View style={estilo.cartao}>

                    <View style={estilo.tituloSecao}>
                        <Ionicons name="time-outline" size={20} color="#2563eb" />
                        <Text style={estilo.textoTituloSecao}>Histórico</Text>
                    </View>

                    <View style={estilo.informacao}>
                        <Ionicons name="add-circle-outline" size={19} color="#64748b" />
                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>Data de criação</Text>
                            <Text style={estilo.valorInformacao}>
                                {formatarData(item.data_criacao)}
                            </Text>
                        </View>
                    </View>

                    <View style={estilo.informacao}>
                        <Ionicons name="refresh-circle-outline" size={19} color="#64748b" />
                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>Última atualização</Text>
                            <Text style={estilo.valorInformacao}>
                                {formatarData(item.data_atualizacao)}
                            </Text>
                        </View>
                    </View>

                </View>

            </ScrollView>

        </View>
    );
}

const estilo = StyleSheet.create({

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
        marginTop: 4,
    },

    identificadorTopo: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "#1d4ed8",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
    },

    textoIdentificador: {
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: 14,
    },

    conteudo: {
        flexGrow: 1,
        width: "100%",
        padding: 16,
        alignItems: "center",
    },

    cartaoPrincipal: {
        width: "100%",
        maxWidth: 650,
        backgroundColor: "#ffffff",
        borderRadius: 14,
        padding: 20,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#e2e8f0",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },

    rotuloSecundario: {
        color: "#94a3b8",
        fontSize: 12,
        fontWeight: "bold",
        marginBottom: 8,
    },

    titulo: {
        color: "#1e293b",
        fontSize: 23,
        fontWeight: "bold",
        marginBottom: 15,
    },

    etiquetas: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },

    etiqueta: {
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 20,
    },

    textoEtiqueta: {
        fontSize: 12,
        fontWeight: "bold",
    },

    cartao: {
        width: "100%",
        maxWidth: 650,
        backgroundColor: "#ffffff",
        borderRadius: 14,
        padding: 19,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#e2e8f0",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },

    tituloSecao: {
        flexDirection: "row",
        alignItems: "center",
        gap: 9,
        marginBottom: 15,
    },

    textoTituloSecao: {
        color: "#1e293b",
        fontSize: 16,
        fontWeight: "bold",
    },

    descricao: {
        color: "#475569",
        fontSize: 14,
        lineHeight: 22,
    },

    divisor: {
        height: 1,
        backgroundColor: "#e2e8f0",
        marginVertical: 16,
    },

    informacao: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
        marginBottom: 16,
    },

    conteudoInformacao: {
        flex: 1,
    },

    rotuloInformacao: {
        color: "#94a3b8",
        fontSize: 12,
        marginBottom: 4,
    },

    valorInformacao: {
        color: "#334155",
        fontSize: 14,
        fontWeight: "600",
    },

});

export default ListarTarefa;
