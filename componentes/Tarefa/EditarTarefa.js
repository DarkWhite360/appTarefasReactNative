import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Alert } from "react-native";
import api from "../../service/api";
import { Picker } from '@react-native-picker/picker';

function EditarTarefa({ route, navigation }) {

    const tarefa = route.params.item;

    const id = tarefa.id;

    const [titulo, setTitulo] = useState(tarefa.titulo || "");
    const [descricao, setDescricao] = useState(tarefa.descricao || "");
    const [observacao, setObservacao] = useState(tarefa.observacao || "");
    const [preco, setPreco] = useState(String(tarefa.preco ?? ""));
    const [prioridade, setPrioridade] = useState(tarefa.prioridade || "");
    const [dataLimite, setDataLimite] = useState(
        tarefa.dataLimite ? String(tarefa.dataLimite).substring(0, 10) : ""
    );
    const [status, setStatus] = useState(tarefa.status || "");
    const [responsavel, setResponsavel] = useState(
        String(tarefa.id_responsavel ?? tarefa.responsavel?.id ?? "")
    );

    const [responsaveis, setResponsaveis] = useState([]);

    const buscarResponsaveis = async () => {
        try {
            const resposta = await api.get("/responsaveis");

            setResponsaveis(resposta.data);

            console.log("Responsáveis carregados:", resposta.data);

        } catch (error) {
            console.log(
                "Erro ao buscar responsáveis:",
                error.response?.data?.mensagem || error.message
            );
        }
    };

    useEffect(() => {
        buscarResponsaveis();
    }, []);

    const atualizar = async () => {

        if (
            !titulo.trim() ||
            !descricao.trim() ||
            !prioridade ||
            !responsavel
        ) {
            Alert.alert("Atenção", "Preencha os campos obrigatórios.");
            return;
        }

        try {

            const dadosTarefa = {
                titulo,
                descricao,
                observacao,
                preco: preco ? Number(preco) : 0,
                prioridade,
                dataLimite: dataLimite || null,
                status,
                id_responsavel: Number(responsavel)
            };

            const resposta = await api.put(
                `/tarefas/${id}`,
                dadosTarefa
            );

            console.log("Tarefa atualizada:", resposta.data);

            console.log("Tarefa atualizada com sucesso!");

            navigation.goBack();

        } catch (error) {

            console.log(
                "Erro ao atualizar tarefa:",
                error.response?.data || error.message
            );

            Alert.alert(
                "Erro",
                error.response?.data?.mensagem ||
                "Não foi possível atualizar a tarefa."
            );

        }
    };

    return (
        <View style={estilo.container}>

            <View style={estilo.todo}>
                <View style={estilo.topo}>
                    <Text style={estilo.textoTopo}>Editar Tarefa</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={estilo.cadastrarTarefas}>
                <View style={estilo.itemLista}>

                    <Text style={estilo.titulo}>Titulo da Tarefa:</Text>
                    <TextInput
                        value={titulo}
                        onChangeText={setTitulo}
                        style={estilo.input}
                    />

                    <Text style={estilo.rotulo}>Descrição:</Text>
                    <TextInput
                        value={descricao}
                        onChangeText={setDescricao}
                        multiline={true}
                        numberOfLines={4}
                        style={estilo.inputDescricao}
                    />

                    <Text style={estilo.rotulo}>Observação:</Text>
                    <TextInput
                        value={observacao}
                        onChangeText={setObservacao}
                        multiline={true}
                        numberOfLines={4}
                        style={estilo.inputDescricao}
                    />

                    <Text style={estilo.rotulo}>Preço:</Text>
                    <TextInput
                        value={preco}
                        onChangeText={setPreco}
                        style={estilo.input}
                    />

                    <Text style={estilo.rotulo}>Prioridade:</Text>
                    <Picker
                        selectedValue={prioridade}
                        onValueChange={(itemValue) => { console.log("Prioridade Selecioanda:", prioridade); setPrioridade(itemValue) }}
                        style={estilo.input}
                    >
                        <Picker.Item label="ALTA" value="ALTA" />
                        <Picker.Item label="MÉDIA" value="MÉDIA" />
                        <Picker.Item label="BAIXA" value="BAIXA" />
                    </Picker>

                    <Text style={estilo.rotulo}>Data Limite:</Text>
                    <TextInput
                        value={dataLimite}
                        onChangeText={setDataLimite}
                        style={estilo.input}
                    />

                    <Text style={estilo.rotulo}>Status:</Text>
                    <Picker
                        selectedValue={status}
                        onValueChange={(itemValue) => { console.log("Status selecioando:", status); setStatus(itemValue) }}
                        style={estilo.input}
                    >
                        <Picker.Item label="PENDENTE" value="PENDENTE" />
                        <Picker.Item label="EM_ANDAMENTO" value="EM_ANDAMENTO" />
                        <Picker.Item label="CONCLUÍDO" value="CONCLUIDO" />
                    </Picker>


                    <Text style={estilo.rotulo}>Responsável:</Text>

                    <Picker
                        selectedValue={responsavel}
                        onValueChange={(itemValue) => {
                            setResponsavel(itemValue);
                            console.log("ID do responsável selecionado:", itemValue);
                        }}
                        style={estilo.input}
                    >
                        <Picker.Item
                            label="Selecione um responsável"
                            value=""
                        />

                        {responsaveis.map((item) => (
                            <Picker.Item
                                key={item.id}
                                label={item.nome}
                                value={String(item.id)}
                            />
                        ))}
                    </Picker>

                    <View style={estilo.acao}>
                        <TouchableOpacity onPress={atualizar} style={estilo.botaoSalvar}>
                            <Text style={estilo.textoBotao}>Atualizar</Text>
                        </TouchableOpacity>
                    </View>

                </View>

            </ScrollView>
        </View >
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

export default EditarTarefa;