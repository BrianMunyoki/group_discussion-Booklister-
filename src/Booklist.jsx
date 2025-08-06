function BookLister(){
    const books = ['48 Laws of Power','Atomic Habits','Harry Potter','The river and the Source','Chozi la Heri','Kigogo'];
    return (
        <div>
           <ul>
            {books.map((book,index)=>{
                return <li key={index}>{book}</li>
            } )}
           </ul>
        </div>
    )
}

export default BookLister;