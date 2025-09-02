import Book from "./Book";

const BookList = ({ books, handleAdd }) => {
  return (
    <div>
      {books.map((book) => (
        <Book handleAdd={handleAdd} key={book.id} book={book} />
      ))}
    </div>
  );
};

export default BookList;
