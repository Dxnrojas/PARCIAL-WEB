import { useState, useEffect } from "react";
import Book from "./components/Book";
import ListBook from "./components/ListBook";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    fetch(`https://openlibrary.org/search.json?q=${search}&limit=10`)
      .then((res) => res.json())
      .then((datos) => setBooks(datos.docs))
      .catch((error) => setError(error));
  };

  return (
    <>
      <input
        type="text"
        placeholder="Search Book"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Buscar</button>
      <ListBook></ListBook>
    </>
  );
}

export default App;
