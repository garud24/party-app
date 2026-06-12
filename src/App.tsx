import React from 'react';
import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import List from './components/List';
import AddToList from './components/AddToList';

export interface IState {
  people:{
    name: string,
    age: number,
    linkedIn: string,
    note?: string
  }[] // define an Interface

}
function App() {

  const [people, setPeople] = useState<IState["people"]>([
    {
      name: "Jhon Doe",
      linkedIn: "https://static.wikitide.net/mashuptourneyswiki/8/8e/GOM_-_John_Doe_-_dreamingFIFI.png",
      age: 28,
      note: "He is currently unemployed"
    }
  ]) // define a state

  // what if I need to map people
  return (
    <div className="App">
      <h1>People invited to my Party</h1>
      <List people={people}/>
      <AddToList people={people} setPeople={setPeople} />
    </div>
  );
}

export default App;
