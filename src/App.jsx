import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [pets, setPets] = useState([]);
  const [formData, setFormData] = useState({ name: "", type: "", age: "" });
  const [editId, setEditId] = useState(null);
  const [alertMsg, setAlertMsg] = useState(null);
  const [alertType, setAlertType] = useState("success");

  // 🔹 Fetch Pets (GET)
  const fetchPets = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      const petsData = data.slice(0, 5).map((item) => ({
        id: item.id,
        name: item.name,
        type: "Dog",
        age: Math.floor(Math.random() * 10) + 1,
      }));
      setPets(petsData);
    } catch (err) {
      console.error("Error fetching pets:", err);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  // 🔹 Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Show alert message
  const showAlert = (msg, type = "success") => {
    setAlertMsg(msg);
    setAlertType(type);
    setTimeout(() => setAlertMsg(null), 2500);
  };

  // 🔹 Add or Update Pet
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.type || !formData.age) {
      showAlert("All fields are required!", "danger");
      return;
    }

    if (editId) {
      // Update pet (PUT)
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${editId}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );
        const updatedPet = await res.json();
        setPets(pets.map((p) => (p.id === editId ? { ...updatedPet, id: editId } : p)));
        setEditId(null);
        setFormData({ name: "", type: "", age: "" });
        showAlert("Pet updated successfully!", "warning");
      } catch (err) {
        console.error("Error updating pet:", err);
        showAlert("Error updating pet!", "danger");
      }
    } else {
      // Add new pet (POST)
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const newPet = await res.json();
        setPets([...pets, { ...newPet, id: Date.now() }]);
        setFormData({ name: "", type: "", age: "" });
        showAlert("Pet added successfully!", "success");
      } catch (err) {
        console.error("Error adding pet:", err);
        showAlert("Error adding pet!", "danger");
      }
    }
  };

  // 🔹 Edit Pet
  const handleEdit = (pet) => {
    setFormData({ name: pet.name, type: pet.type, age: pet.age });
    setEditId(pet.id);
  };

  // 🔹 Delete Pet
  const handleDelete = async (id) => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "DELETE",
      });
      setPets(pets.filter((p) => p.id !== id));
      showAlert("Pet deleted successfully!", "danger");
    } catch (err) {
      console.error("Error deleting pet:", err);
      showAlert("Error deleting pet!", "danger");
    }
  };

  return (
    <div
      className="bg-image min-vh-100"
      style={{
        backgroundImage:
          "url('https://t3.ftcdn.net/jpg/16/14/55/98/360_F_1614559800_VG7EMfbpcnEiX9B0NAA77b9kdMjfnp0z.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container py-5">
        <div className="card shadow-lg p-4 bg-light bg-opacity-75">
          <h2 className="text-center mb-4 text-primary fw-bold">
            🐾 Pet Management System
          </h2>

          {/* Alert Section */}
          {alertMsg && (
            <div className={`alert alert-${alertType} text-center`} role="alert">
              {alertMsg}
            </div>
          )}

          {/* Form Section */}
          <form onSubmit={handleSubmit} className="mb-4">
            <div className="row g-3">
              <div className="col-md-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Pet Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="col-md-4">
                <input
                  type="text"
                  name="type"
                  placeholder="Pet Type (e.g. Dog, Cat)"
                  value={formData.type}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="col-md-3">
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="col-md-1 d-grid">
                <button
                  type="submit"
                  className={`btn ${editId ? "btn-warning" : "btn-success"}`}
                >
                  {editId ? "Update" : "Add"}
                </button>
              </div>
            </div>
          </form>

          {/* Table Section */}
          <div className="table-responsive">
            <table className="table table-bordered table-hover text-center align-middle">
              <thead className="table-primary">
                <tr>
                  <th>ID</th>
                  <th>Pet Name</th>
                  <th>Type</th>
                  <th>Age</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="table-light">
                {pets.length > 0 ? (
                  pets.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.name}</td>
                      <td>{p.type}</td>
                      <td>{p.age}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary me-2"
                          onClick={() => handleEdit(p)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(p.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-muted">
                      No pets found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="text-center text-secondary mt-3">
            © 2025 Pet Management System | Designed by You 🐕‍🦺
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
