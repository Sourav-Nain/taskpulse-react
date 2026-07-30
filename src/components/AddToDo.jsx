import { useState } from "react";

function AddToDo({ onNewItem }) {
    const [todoName, setTodoName] = useState("");
    const [dueDate, setDueDate] = useState("");

    const handleNameChange = (event) => {
        setTodoName(event.target.value);
    };

    const handleDateChange = (event) => {
        setDueDate(event.target.value);
    };

    const handleAddButtonClicked = (event) => {
        event.preventDefault();
        if (todoName.trim() === "") {
            alert("Please enter a task name!");
            return;
        }
        if (!dueDate) {
            alert("Please select a due date!");
            return;
        }
        onNewItem(todoName, dueDate);
        setTodoName("");
        setDueDate("");
    };

    return (
        <form className="container" onSubmit={handleAddButtonClicked}>
            <div className="row">
                <div className="col-12 col-sm-6 col-md-6 mb-2 mb-sm-0">
                    <input
                        type="text"
                        placeholder="Enter Task here"
                        value={todoName}
                        onChange={handleNameChange}
                    />
                </div>
                <div className="col-12 col-sm-4 col-md-4 mb-2 mb-sm-0">
                    <input
                        type="date"
                        value={dueDate}
                        onChange={handleDateChange}
                    />
                </div>
                <div className="col-12 col-sm-2 col-md-2">
                    <button type="submit" className="btn btn-success">
                        Add
                    </button>
                </div>
            </div>
        </form>
    );
}

export default AddToDo;
