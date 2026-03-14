import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from "react";
import { FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { nextId } from '../util/geral';

export default function Index() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);
   
  function adicionarTarefa() {
    if (tarefa.trim() != "") {
      setTarefas([...tarefas, {id: nextId(tarefas), nome: tarefa.trim()}]);
      setTarefa('');      
    }    
  }

  function removerTarefa(id) {    
    setTarefas(tarefas.filter( (value) => value.id != id));
  }

  function RenderTopo() {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 10
        }}
      >
        <TextInput
          placeholder="Digite uma tarefa"
          onChangeText={ novoTexto => setTarefa(novoTexto)}
          defaultValue={tarefa}
          style={{
            flex: 1,
            borderWidth: 1,
            marginRight: 5
          }}
        />
        <TouchableOpacity
          onPress={ adicionarTarefa }
        >
          <AntDesign name="plus-circle" size={30} color="black" />
        </TouchableOpacity>
      </View>
    );
  }

  function RenderItem({tarefa}) {
    return (
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: 'lightgray',
          padding: 7
        }}
      >
        <Text style={{flex: 1}}>{tarefa.nome}</Text>
        <TouchableOpacity
          onPress={ () => removerTarefa(tarefa.id)}
        >
          <FontAwesome name="trash-o" size={24} color="black" />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        padding: 16
      }}
    >
      <FlatList
        data={tarefas}
        renderItem={ ({item}) => <RenderItem tarefa={item} /> }
        ListHeaderComponent={ () => <RenderTopo /> }
        ItemSeparatorComponent={ () => <View style={{height: 2}}/>}
      />
    </View>
  );
}
