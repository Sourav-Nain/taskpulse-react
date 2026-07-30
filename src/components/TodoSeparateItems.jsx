import ToDoItemNew from './ToDoItemNew'

const TodoSeparateItems = ({ items, onDeleteClick }) => {
    return (
        <div className="item-container">
            {items.map((item) => (
                <ToDoItemNew
                    key={item.name}
                    ToDoName={item.name}
                    ToDoDate={item.dueDate}
                    onDeleteClick={onDeleteClick}
                />
            ))}
        </div>
    );
};

export default TodoSeparateItems;
