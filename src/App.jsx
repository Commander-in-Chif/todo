import { useState } from "react";
import AppHeader from "./AppHeader.jsx";
import SearchPanel from "./SearchPanel.jsx";
import TodoList from "./TodoList.jsx";
import ItemsFilter from "./ItemsFilter.jsx";
import AddItems from "./AddItems.jsx";

let maxID = 1000;
const App = () => {

  const [items, setItems] = useState([
    { id: 1, label: 'Проснуться' },
    { id: 2, label: 'Умыться', important: true },
    { id: 3, label: 'Покушать'}
  ]);

  
  const addItems = (text) => {
    setItems((items) => {
        const newItem ={
          id: maxID++,
          label: text,
          important: false
        }
        return [...items, newItem]
    })
  }
  
const deleteItems = (id) => {
    setItems((items) => {
      const index = items.findIndex(element => element.id === id)
      const before = items.slice(0, index);
      const after = items.slice(index + 1);
      return [...before, ...after]
    })
}

  return(
    <div className="container">
      <AppHeader/>
      <div className="row">
        <div className="col-6">
          <SearchPanel/>
        </div>
        <div className="col-6">
          <ItemsFilter/>
        </div>
      </div>
      <TodoList todos = {items} onDeleted = {deleteItems}/>
      <AddItems onAdd = {addItems}/>
    </div>
  )
}

export default App;