import { useState } from "react";
import Header from "./Header";
import Booklist from "./BookList";

function App() {
  return (
    <>
      <Header />
      <Booklist
        books={[
          { id: 1, title: "Shadow Slave", author: "GuiltyThree" },
          { id: 2, title: "Atomic Habits", author: "James Clear" },
          { id: 3, title: "Supreme Magus", author: "Legion20" },
        ]}
      />
    </>
  );
}

export default App;
