import { nextId } from '@/util/geral';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React, { useCallback, useState } from "react";
import { FlatList, Keyboard, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

function RenderTopo({adicionarTarefa}) {
  const [tarefa, setTarefa] = useState('');

  function handleAdd(){
    if (!tarefa.trim()) return;

    adicionarTarefa(tarefa);
    setTarefa('');
    Keyboard.dismiss();
  }

  return (
    <View
      style={styles.viewTopo}
    >
      <TextInput
        placeholder="Ex.: Estudar React Native"
        onChangeText={ novoTexto => setTarefa(novoTexto)}
        value={tarefa}
        style={styles.input}
      />
      <Pressable
        onPress={ handleAdd }
      >
        <AntDesign name="plus-circle" size={30} color="black" />
      </Pressable>
    </View>
  );
}

const RenderItem = React.memo( ({tarefa, removerTarefa}) => {
  
  function handleRemove(){
    removerTarefa(tarefa.id);
  }
  
  return (
    <View
      style={styles.item}
    >
      <Text style={{flex: 1}}>{tarefa.nome}</Text>
      <Pressable
        onPress={ handleRemove }
      >
        <FontAwesome name="trash-o" size={24} color="black" />
      </Pressable>
    </View>
  );
} );

export default function Index() {
  const [tarefas, setTarefas] = useState([]);

  const adicionarTarefa = useCallback((tarefa) => {
    setTarefas(prev => [...prev, {id: nextId(prev), nome: tarefa.trim()}]);    
  },[]);

  const removerTarefa = useCallback((id) => {    
    setTarefas(prev => prev.filter( t => t.id !== id));
  }, []);

  const Separator = () => <View style={{height: 2}}/>;

  return (
    <View
      style={styles.container}
    >
      <RenderTopo adicionarTarefa={adicionarTarefa}/>
      <FlatList
        data={tarefas}
        renderItem={ ({item}) => <RenderItem tarefa={item} removerTarefa={removerTarefa} /> }
        ItemSeparatorComponent={ Separator }
        keyExtractor={ item => item.id.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({

container: {
  flex: 1,
  padding: 16
},

viewTopo: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 10
},

input: {
  flex: 1,
  borderWidth: 1,
  marginRight: 5
},

item: {
  flexDirection: 'row',
  backgroundColor: 'lightgray',
  padding: 7
}

});