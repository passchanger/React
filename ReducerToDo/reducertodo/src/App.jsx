import { useState, useReducer } from "react";
import "./App.css";

const initialState = {
  count: 0,
  totalCount: 0,
  todos: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload,
            completed: false,
          },
        ],
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    case "EDIT_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, text: action.payload.text }
            : todo,
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "CLEAR_TODOS":
      return {
        ...state,
        todos: [],
      };

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [input, setInput] = useState("");

  const handleAddTodo = () => {
    if (!input.trim()) return;
    dispatch({ type: "ADD_TODO", payload: input });
    setInput("");
  };
  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f4f6f8",
    },
    card: {
      backgroundColor: "#fff",
      padding: "20px 25px",
      width: "360px",
      borderRadius: "10px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    },
    heading: {
      textAlign: "center",
      marginBottom: "15px",
      color: "#333",
    },
    input: {
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "6px",
      marginBottom: "10px",
      fontSize: "14px",
    },
    buttonGroup: {
      display: "flex",
      gap: "8px",
      marginBottom: "10px",
    },
    addButton: {
      flex: 1,
      backgroundColor: "#4caf50",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      padding: "8px",
      cursor: "pointer",
    },
    clearButton: {
      flex: 1,
      backgroundColor: "#f44336",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      padding: "8px",
      cursor: "pointer",
    },
    list: {
      listStyle: "none",
      padding: 0,
      marginTop: "10px",
    },
    listItem: {
      display: "flex",
      alignItems: "center",
      backgroundColor: "#f9f9f9",
      padding: "8px 10px",
      marginBottom: "8px",
      borderRadius: "6px",
    },
    todoText: {
      flex: 1,
      cursor: "pointer",
      color: "#333",
    },
    completed: {
      textDecoration: "line-through",
      color: "#888",
    },
    deleteButton: {
      background: "transparent",
      border: "none",
      fontSize: "16px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Todo List (useReducer)</h2>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add todo"
        />

        <div style={styles.buttonGroup}>
          <button style={styles.addButton} onClick={handleAddTodo}>
            Add
          </button>
          <button
            style={styles.clearButton}
            onClick={() => dispatch({ type: "CLEAR_TODOS" })}
          >
            Clear
          </button>
        </div>

        <ul style={styles.list}>
          {state.todos.map((todo) => (
            <li key={todo.id} style={styles.listItem}>
              <span
                style={{
                  ...styles.todoText,
                  ...(todo.completed ? styles.completed : {}),
                }}
                onClick={() =>
                  dispatch({
                    type: "TOGGLE_TODO",
                    payload: todo.id,
                  })
                }
              >
                {todo.text}
              </span>

              <button
                style={styles.deleteButton}
                onClick={() =>
                  dispatch({
                    type: "DELETE_TODO",
                    payload: todo.id,
                  })
                }
              >
                delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
