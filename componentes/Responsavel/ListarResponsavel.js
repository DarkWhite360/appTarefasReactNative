
import { useState } from "react";
import { Text, View, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

function ListarResponsavel({ route }) {

    const itemRota = route.params;
    const [item] = useState(itemRota.item);

    const statusNormalizado = String(item.status || "").toUpperCase();

    const coresStatus = {
        ATIVO: {
            fundo: "#dcfce7",
            texto: "#166534",
            rotulo: "Ativo"
        },
        INATIVO: {
            fundo: "#fee2e2",
            texto: "#b91c1c",
            rotulo: "Inativo"
        }
    };

    const statusInfo = coresStatus[statusNormalizado] || {
        fundo: "#e2e8f0",
        texto: "#475569",
        rotulo: item.status || "Não informado"
    };

    return (
        <View style={estilo.container}>

            <View style={estilo.topo}>
                <View>
                    <Text style={estilo.textoTopo}>Perfil do Responsável </Text>
                    <Text style={estilo.subtituloTopo}>Informações cadastrais</Text>
                </View>

                <View style={estilo.identificadorTopo}>
                    <Ionicons name="person-outline" size={18} color="#ffffff" />
                    <Text style={estilo.textoIdentificador}>#{item.id}</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={estilo.conteudo} showsVerticalScrollIndicator={false}>

                <View style={estilo.cartaoPrincipal}>

                    <View style={estilo.avatar}>
                        <Ionicons name="person" size={42} color="#2563eb" />
                    </View>

                    <Text style={estilo.nome}> {item.nome} </Text>

                    <Text style={estilo.cargoPrincipal}> {item.cargo || "Cargo não informado"} </Text>

                    <View style={[estilo.etiquetaStatus, { backgroundColor: statusInfo.fundo }]}>
                        <View style={[estilo.indicadorStatus, { backgroundColor: statusInfo.texto }]} />

                        <Text style={[estilo.textoStatus, { color: statusInfo.texto }]}> {statusInfo.rotulo} </Text>
                    </View>

                </View>

                <View style={estilo.cartao}>

                    <View style={estilo.tituloSecao}>
                        <Ionicons name="person-circle-outline" size={21} color="#2563eb"/>
                        <Text style={estilo.textoTituloSecao}> Dados pessoais </Text>
                    </View>

                    <View style={estilo.informacao}>
                        <Ionicons name="mail-outline" size={20} color="#64748b" />

                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>E-mail</Text>
                            <Text style={estilo.valorInformacao}>{item.email || "Não informado"}</Text>
                        </View>
                    </View>

                    <View style={estilo.divisor} />

                    <View style={estilo.informacao}>
                        <Ionicons name="call-outline" size={20} color="#64748b"/>

                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>Telefone</Text>
                            <Text style={estilo.valorInformacao}>{item.telefone || "Não informado"}</Text>
                        </View>
                    </View>

                </View>

                <View style={estilo.cartao}>

                    <View style={estilo.tituloSecao}>
                        <Ionicons name="briefcase-outline" size={21} color="#2563eb"/>
                        <Text style={estilo.textoTituloSecao}>Informações profissionais</Text>
                    </View>

                    <View style={estilo.informacao}>
                        <Ionicons name="business-outline" size={20} color="#64748b"/>

                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>Departamento</Text>
                            <Text style={estilo.valorInformacao}>{item.departamento || "Não informado"}</Text>
                        </View>
                    </View>

                    <View style={estilo.divisor} />

                    <View style={estilo.informacao}>
                        <Ionicons name="id-card-outline" size={20} color="#64748b"/>

                        <View style={estilo.conteudoInformacao}>
                            <Text style={estilo.rotuloInformacao}>Cargo</Text>
                            <Text style={estilo.valorInformacao}>{item.cargo || "Não informado"}</Text>
                        </View>
                    </View>

                </View>

                <View style={estilo.cartaoRodape}>
                    <Ionicons name="information-circle-outline" size={19} color="#64748b"/>
                    <Text style={estilo.textoRodape}> Identificação do responsável: #{item.id} </Text>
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
        fontSize: 22,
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
        padding: 24,
        marginBottom: 15,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#e2e8f0",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },

    avatar: {
        width: 85,
        height: 85,
        borderRadius: 43,
        backgroundColor: "#dbeafe",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 14,
    },

    nome: {
        color: "#1e293b",
        fontSize: 23,
        fontWeight: "bold",
        textAlign: "center",
    },

    cargoPrincipal: {
        color: "#64748b",
        fontSize: 14,
        marginTop: 5,
        textAlign: "center",
    },

    etiquetaStatus: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 20,
        marginTop: 15,
    },

    indicadorStatus: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },

    textoStatus: {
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
        marginBottom: 18,
    },

    textoTituloSecao: {
        color: "#1e293b",
        fontSize: 16,
        fontWeight: "bold",
    },

    informacao: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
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

    divisor: {
        height: 1,
        backgroundColor: "#e2e8f0",
        marginVertical: 15,
    },

    cartaoRodape: {
        width: "100%",
        maxWidth: 650,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        padding: 14,
        marginBottom: 10,
    },

    textoRodape: {
        color: "#64748b",
        fontSize: 12,
    },

});

export default ListarResponsavel;
