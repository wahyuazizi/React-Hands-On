import Form from "./../organism/trainee/Form";
import { useState } from "react";
import type { Trainee } from "./../../types/TraineeTypes";
import List from "./../organism/trainee/List";
export default function TraineePages() {
  const [trainees, setTrainees] = useState<Trainee[]>([
    { firstName: "Wahyu", lastName: "Azizi", age: 100, userName: "wahyu16_" },
  ]);

  const [isList, setIsList] = useState(true);
  const toForm = () => setIsList(!isList);

  const handleAdd = (data: Trainee) => {
    setTrainees(prev => [...prev, data])
  }

  return <>
  {isList ? 
  <List items={trainees} showForm={toForm}/> : 
  <Form onAdd={handleAdd} showList={toForm}/>
  }</>;
}
