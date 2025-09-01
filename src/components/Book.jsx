const Book = ({ Book }) => {

 return (
    <>
    <h1>{Book.docs.title}</h1>
    <p>{Book.docs.author_key}</p>
    <p>{Book.docs.first_publish_year}</p>
    <button>Agregar a Lista</button>
    </>
 )
};

export default Book;