import React from "react";
import Book from "./Book";

function Booklist({ books }) {
  return (
    <div>
      <h2>Book List</h2>{" "}
      <ol>
        {books.map((book) => (
          <li key={book.id}>
            <Book book={book} />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Booklist;
