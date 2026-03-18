import React, { useState } from "react";
import { FaRegTrashAlt, FaEdit } from "react-icons/fa";

const Content = () => {
  const [items, setItems] = useState([
    { id: 1, label: "Html & CSS", checked: true },
    { id: 2, label: "Javascript", checked: true },
    { id: 3, label: "React js", checked: false },
  ]);

  const [newItem, setNewItem] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Toggle checkbox
  const handleChecked = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  // Add or Save item
  const handleAddOrSaveItem = () => {
    if (!newItem.trim()) return; // Prevent adding empty items

    if (editingId !== null) {
      // Save edited item
      setItems(
        items.map((item) =>
          item.id === editingId ? { ...item, label: newItem } : item
        )
      );
      setEditingId(null);
    } else {
      // Add new item
      setItems([
        ...items,
        { id: items.length + 1, label: newItem, checked: false },
      ]);
    }

    setNewItem(""); // Clear input
  };

  // Edit item
  const handleUpdate = (id) => {
    const itemToEdit = items.find((item) => item.id === id);
    if (!itemToEdit) return;

    setNewItem(itemToEdit.label);
    setEditingId(id);
  };

  // Delete item
  const handleDelete = (id) => {
    setItems((prevItems) =>
      prevItems
        .filter((item) => item.id !== id)
        .map((item, index) => ({ ...item, id: index + 1 })) // Reassign IDs
    );

    if (editingId === id) {
      setEditingId(null);
      setNewItem("");
    }
  };

  return (
    <main>
      <div>
        <input
          type="text"
          value={newItem}
          placeholder="Add New Item"
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button onClick={handleAddOrSaveItem}>
          {editingId !== null ? "Save" : "Add"}
        </button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.id} className="item">
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => handleChecked(item.id)}
            />
            <label>{item.label}</label>
            <FaEdit
              role="button"
              tabIndex={0}
              onClick={() => handleUpdate(item.id)}
            />
            <FaRegTrashAlt
              role="button"
              tabIndex={0}
              onClick={() => handleDelete(item.id)}
            />
          </li>
        ))}
      </ul>
    </main>
  );
};

export default Content;