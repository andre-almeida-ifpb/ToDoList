import { nextId } from '@/util/geral';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React, { useCallback, useState } from "react";
import { FlatList, Keyboard, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface Tarefa {
  id: number, 
  nome: string
};

function RenderTopo({adicionarTarefa}: {adicionarTarefa: (tarefa: string) => void}) {
  const [tarefa, setTarefa] = useState<string>('');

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

const RenderItem = React.memo( ({tarefa, removerTarefa}: {tarefa: Tarefa, removerTarefa: (id: number) => void}) => {
  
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
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  const adicionarTarefa = useCallback((tarefa: string) => {
    setTarefas(prev => [...prev, {id: nextId(prev), nome: tarefa.trim()}]);    
  },[]);

  const removerTarefa = useCallback((id: number) => {    
    setTarefas(prev => prev.filter( (t: Tarefa) => t.id !== id));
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
        keyExtractor={ (item: Tarefa) => item.id.toString()}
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