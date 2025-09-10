import React , { useEffect , useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View , ActivityIndicator } from 'react-native';
import axios from 'axios';

//Define o tipo do estado
type Post= {
  title: string;
  body: string;
};

//O componente App é o ponto de entrada da aplicação
const App =() => {
  const[post,setPost] = useState<Post | null>(null);

  // useEffect é um hook que permir executar efeitos colaterais em componentes funcionais
  useEffect( () => {
    axios.get('https://jsonplaceholder.typicode.com/posts/1')
    .then(Response => setPost(Response.data)); // Agora o typscript entende o tippo
  },[]);

  if(!post){
    return <ActivityIndicator size="large" color="#0000ff"></ActivityIndicator>
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </View>
  )
};

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  title:{
    fontSize:24,
    fontWeight: 'bold',
    marginBottom: 10
  },
  body:{
    fontSize: 10
  }
});

export default App;