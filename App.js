import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { Slider } from 'react-native-elements';
import { Picker, Switch } from 'react-native-web';

export default function App() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState(0)
  const [value, setValue] = useState("Masculino")
  const [slide, setSlide] = useState(0)
  const [estudante, setEstudante] = useState(false)

  

  const cadastrar = () => {
    if (nome == "" || idade <= 0 || slide <= 0 || isNaN(idade) ) {
      alert("Preencha todos os campos necessários de forma correta");
      return;
    }

    if (estudante == true) {
      alert("Cliente Cadastrado!\nNome: " + nome + "\nIdade: " + idade + "\nSexo: " + value + "\nÉ estudante: Sim!" + "\nLimite da conta: " + slide)

    } else {
      alert("Cliente Cadastrado!\nNome: " + nome + "\nIdade: " + idade + "\nSexo: " + value + "\nÉ estudante: Não!" + "\nLimite da conta: " + slide)
    }

    console.log("Idade: " + idade);
  }

  console.log(value)  
  return (
    <View style={styles.container}>
      <View style={styles.principal}>
        <Text style={{color: '#1b1b1bff', fontSize:50, fontWeight:700, paddingVertical:10, paddingHorizontal:10}}>Cadastro de Usuário</Text>
        <TextInput placeholder='Digite seu nome aqui*' style={{width: '50%', borderWidth: 0, height: 25, backgroundColor:'white', color:'#a3a3a3ff', marginBottom:5}}
        onChangeText={(nam) => {setNome(nam)}}/>
        <TextInput placeholder='Digite sua idade*' style={{width: '50%', borderWidth: 0, height: 25, backgroundColor:'white', color:'#a3a3a3ff', marginBottom:5}}
        onChangeText={(idad) => {parseFloat(idad)
          setIdade(idad)}
        }/>

        <View style={{flexDirection:'row', justifyContent:"space-between" , alignItems:'center', width: '50%'}}>
            <View style={{flexDirection:'row', gap: 10}}>
              <Text style={{fontSize: 15, fontWeight: 500, color: '#1b1b1bff'}}>Você é estudante?</Text>
              <Switch value={estudante} onValueChange={(valorSwitch) => {setEstudante(valorSwitch)}}></Switch>
            </View>
            <Picker selectedValue={value} onValueChange={(itemValue, itemIndex) => setValue(itemValue)} >
              <Picker.Item key={1} value='Masculino' label='Masculino'/>
              <Picker.Item key={2} value='Feminino' label='Feminino'/>
          </Picker>
        </View>
      
        <View style={{flexDirection: 'row', width: '50%', alignItems:'center', gap: 20}}>
          <Slider style={{width: '90%'}}
          value={slide}
          step={1}
          thumbStyle={{height: 20, width: 50, backgroundColor: 'blue'}}
          trackStyle={{height: 10, borderRadius: 15}}
          minimumValue={0}
          maximumValue={500}
          minimumTrackTintColor='blue'
          maximumTrackTintColor='lightgray'
          onValueChange={(novoValor) => {parseFloat(novoValor)
            setSlide(novoValor)}}
          />
          <Text>{slide + '*'}</Text>
        </View>
        <Button title='Cadastrar!'
        color="blue"
        onPress={cadastrar}/>


      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3b3b3bff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  picker: {
    width: 250,
  },

  principal: {
    width:'100%',
    maxWidth: 560,
    backgroundColor: '#f6f6f6',
    alignItems: 'center',
    paddingHorizontal: 0,
    paddingVertical:18,
  },
});
