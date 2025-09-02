import { useState } from "react";
import Book from "./components/Book";
import ListBook from "./components/ListBook";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [add, addBook] = useState([]);

  const handleSearch = async () => {
    await fetch(`https://openlibrary.org/search.json?q=${search}&limit=10`)
      .then((res) => res.json())
      .then((datos) => setBooks(datos.docs))
      .catch((error) => setError(error));
  };
  console.log(books);

  const handleAdd = (book) => {
    addBook((prev) => [...prev, book]);
    // addBook((prev) => prev.filter(book) => book.id !== b.id ) //Aqui tengo que hacer la funcion para comparar el libronactual con el libro que esta alli, una vez se realice esa funcion se hacela copia ede ese array y se hace la lista de agr4egados 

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
      <ListBook books={books}></ListBook>
    </>
  );
}

export default App;
