import { useState } from 'react';

const Bookshelf = () => {
    const [books, setBooks] = useState([]);
    const [newBook, setNewBook] = useState({
        title: "",
        author: "",
    });

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setNewBook({ ...newBook, [name]: value, });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setBooks([...books, newBook]);
        setNewBook({
            title: "",
            author: "",
        });
    };

    return (
        <div className="bookshelfDiv">
            <div className="formDiv">
                <h3>Add a Book</h3>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="title">Title</label>
                    <input id='title' name='title' value={newBook.title} onChange={handleInputChange} type="text" />
                    <label htmlFor="author">Author</label>
                    <input id='author' name='author' value={newBook.author} onChange={handleInputChange} type="text" />
                    <button type="submit">Add Book</button>
                </form>
            </div>
            <div className="bookCardsDiv">
                {books.map((book, index) => (
                    <div key={index} className="bookCard">
                        <h3>{book.title}</h3>
                        <br />
                        by {book.author}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Bookshelf;
