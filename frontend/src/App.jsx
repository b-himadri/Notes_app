import { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);

  // new note states
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");

  // editing states
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editCategoryId, setEditCategoryId] = useState("");

  // new category states
  const [newCategory, setNewCategory] = useState("");

  // filter state
  const [filterCategory, setFilterCategory] = useState("");

  // Fetch notes & categories on page load
  useEffect(() => {
    fetch("http://localhost:3000/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data))
      .catch((err) => console.error(err));

    fetch("http://localhost:3000/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  // Add a new note
  const addNote = async () => {
    if (!title || !content) return alert("Please fill all fields");

    const res = await fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, categoryId }),
    });

    const newNote = await res.json();
    setNotes([...notes, newNote]);
    setTitle("");
    setContent("");
    setCategoryId("");
  };

  // Delete a note
  const deleteNote = async (id) => {
    await fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    });
    setNotes(notes.filter((n) => n.id !== id));
  };

  // Start editing a note
  const startEdit = (note) => {
    setEditId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditCategoryId(note.categoryId || "");
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditId(null);
    setEditTitle("");
    setEditContent("");
    setEditCategoryId("");
  };

  // Save edited note
  const saveEdit = async (id) => {
    const res = await fetch(`http://localhost:3000/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        content: editContent,
        categoryId: editCategoryId,
      }),
    });

    const updatedNote = await res.json();
    setNotes(notes.map((n) => (n.id === id ? updatedNote : n)));
    cancelEdit();
  };

  // Add a new category
  const addCategory = async () => {
    if (!newCategory) return alert("Enter category name");

    const res = await fetch("http://localhost:3000/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCategory }),
    });

    const cat = await res.json();
    setCategories([...categories, cat]);
    setNewCategory("");
  };

  // Helper: get category name by id
  const getCategoryName = (id) => {
    const cat = categories.find((c) => c.id === id);
    return cat ? cat.name : "Uncategorized";
  };

  // Filter notes by category
  const filteredNotes = filterCategory
    ? notes.filter((n) => n.categoryId === Number(filterCategory))
    : notes;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App with Categories</h1>

      {/* Create new category */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="New category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />
        <button onClick={addCategory}>➕ Add Category</button>
      </div>

      {/* Filter notes */}
      <div style={{ marginBottom: "20px" }}>
        <label>Filter by Category: </label>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">All</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Create new note */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(Number(e.target.value))}
        >
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <button onClick={addNote}>Add Note</button>
      </div>

      {/* Notes list */}
      <ul>
        {filteredNotes.map((note) => (
          <li key={note.id}>
            {editId === note.id ? (
              <>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                />
                <select
                  value={editCategoryId}
                  onChange={(e) => setEditCategoryId(Number(e.target.value))}
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <button onClick={() => saveEdit(note.id)}>💾 Save</button>
                <button onClick={cancelEdit}>❌ Cancel</button>
              </>
            ) : (
              <>
                <strong>{note.title}:</strong> {note.content} <br />
                <em>Category: {getCategoryName(note.categoryId)}</em>
                <br />
                <button onClick={() => startEdit(note)}>✏️ Edit</button>
                <button onClick={() => deleteNote(note.id)}>🗑️ Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
