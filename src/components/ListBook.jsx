import Book from "./Book";

const BookList = ({ books }) => {
  <div>
    {books.map((book) => (
      <Book key={book.id} book={book} />
    ))}
  </div>;
};

export default BookList;
