const Book = ({ book, handleAdd }) => {

 return (
    <>
    <h1>{book.title}</h1>
    <p>{book.author_key}</p>
    <p>{book.first_publish_year}</p>
    <button onclick= {handleAdd}>Agregar a Lista</button>
    </>
 )
};

export default Book;