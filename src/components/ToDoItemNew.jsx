function ToDoItemNew({ ToDoName, ToDoDate, onDeleteClick }) {
    return (
        <div className="container item-container todo-item-card">
            <div className="row align-items-center">
                <div className="col-12 col-sm-6 col-md-6 text-break mb-1 mb-sm-0">
                    {ToDoName}
                </div>
                <div className="col-12 col-sm-4 col-md-4 mb-1 mb-sm-0">
                    {ToDoDate}
                </div>
                <div className="col-12 col-sm-2 col-md-2">
                    <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => onDeleteClick(ToDoName)}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ToDoItemNew;
