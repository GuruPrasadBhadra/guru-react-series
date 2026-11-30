import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { todoAdded, todoUpdate } from "../silces/todoslice/TodoSlice";
const AddTodo = () => {
  const [item, setItem] = useState("");

  const Dispatch = useDispatch();
  const editingtodo = useSelector((state) => state.editingTodo);
  const iseditmode = useSelector((state) => state.iseditcompleted);

  const ref = useRef(null);

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (iseditmode) {
      Dispatch(todoUpdate({ id: editingtodo.id, text: item }));
    } else {
      Dispatch(todoAdded(item));
    }
    setItem("");
  };

  useEffect(() => {
    if (iseditmode) {
      setItem(editingtodo.text);
      ref.current.focus()
    }
  }, [iseditmode]);

  return (
    <form onSubmit={addTodoHandler} className="space-x-3 mt-12">
      <input
        type="text"
        ref={ref}
        className="bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        placeholder="Enter a Todo..."
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />
      <button
        type="submit"
        className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg"
      >
        {iseditmode ? "Update Todo" : "Add Todo"}
      </button>
    </form>
  );
};

export default AddTodo;
