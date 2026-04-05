import TodoListItem from './TodoListItem.jsx';

const TodoList = ({todos, onDeleted, onToggleDone, onToggleImportant}) => {
    const elements = todos.map((item) => {
        const {id, ...itemProps} = item; //ДЕСТРУКТУРИЗАЦИЯ ID
        return(
            <li key={id} className="list-group-item">
                <TodoListItem 
                    {...itemProps} 
                    onDeleted = {() => onDeleted(id)}
                    onToggleDone = {() => onToggleDone(id)}
                    onToggleImportant = {() => onToggleImportant(id)}
                />

            </li>
        )
    })

    return(
        <ul className="list-group" id="list">
            {elements}
        </ul>
    )
}

export default TodoList;