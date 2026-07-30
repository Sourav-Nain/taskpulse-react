import { useState, useEffect } from "react";
import AppName from "./components/AppName";
import AddToDo from "./components/AddToDo";
import TodoSeparateItems from "./components/TodoSeparateItems";
import "./App.css";

function App() {
  const initialTodoItems = [
    {
      name: "Buy Milk",
      dueDate: "4/10/2023",
    },
    {
      name: "2 Hours Study",
      dueDate: "4/10/2023",
    },
    {
      name: "Cricket",
      dueDate: "4/10/2023",
    },
    {
      name: "Walking",
      dueDate: "4/10/2023",
    },
  ];

  const [todoItems, setTodoItems] = useState(() => {
    const savedItems = localStorage.getItem("todoItems");
    if (savedItems) {
      try {
        return JSON.parse(savedItems);
      } catch (error) {
        console.error("Failed to load todo list:", error);
      }
    }
    return initialTodoItems;
  });

  // Save items to localStorage whenever todoItems state changes
  useEffect(() => {
    localStorage.setItem("todoItems", JSON.stringify(todoItems));
  }, [todoItems]);

  const handleNewItem = (itemName, itemDueDate) => {
    const newTodoItems = [
      ...todoItems,
      { name: itemName, dueDate: itemDueDate },
    ];
    setTodoItems(newTodoItems);
  };

  const handleDeleteItem = (todoItemName) => {
    const newTodoItems = todoItems.filter((item) => item.name !== todoItemName);
    setTodoItems(newTodoItems);
  };

  return (
    <div className="todo-container text-center">
      <AppName />
      <AddToDo onNewItem={handleNewItem} />
      {todoItems.length === 0 && (
        <p className="welcome-message">Enjoy your day! No pending tasks 🎉</p>
      )}
      <TodoSeparateItems items={todoItems} onDeleteClick={handleDeleteItem} />
    </div>
  );
}

export default App;


