import React, {useState} from 'react';
import {ScrollView,Text,TextInput} from 'react-native';
const split = require('./split');
export default function App() {
  const [total,amount] = useState('1000');
  const [people,count] = useState('3');
  let result;
  try {
    result = split(total.trim() ? Number(total) : NaN, Number(people))
      .map((x,i) => 'Guest '+(i+1)+' · '+x+' cents').join('\n');
  } catch (error) { result = error.message; }
  return <ScrollView contentContainerStyle={{padding:32,paddingTop:72}}>
    <Text>Total in cents</Text>
    <TextInput accessibilityLabel="Total in cents" keyboardType="number-pad" value={total} onChangeText={amount}/>
    <Text>Guests</Text>
    <TextInput accessibilityLabel="Guests" keyboardType="number-pad" value={people} onChangeText={count}/>
    <Text accessibilityLiveRegion="polite">{result}</Text>
  </ScrollView>;
}
