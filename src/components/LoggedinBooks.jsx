import { useEffect, useState } from "react"

export default function Books (){
const [books, setBooks]= useState ([])
const [isReserved, setIsReserved] = useState(false);

useEffect (()=>{
async function getBooks(){
    const response= await fetch ("https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/books")
    const result= await response.json()
    console.log (result)

    setBooks(result)
}

  getBooks()

},[])
async function handleReservation(bookId) {
    console.log("Book reserved with ID:", bookId);
    setIsReserved(true);
  
const response= await fetch ("https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api/reservations",{
  method: "POST",
  headers: {"Content-Type": "application/json",
  Authorization:`Bearer `}
})
    const result= await response.json()
}
return(
<>
{books && (
    books.map((book)=>(
            <>
            <h1 key={book.id}>{book.title}</h1>
            <h2>{book.author}</h2>
            <img 
                src={book.coverimage}
                alt={book.title}
                style={{ width: "150px", height: "auto", objectFit: "cover" }}

            ></img>
             <button
              onClick={() => alert(book.description || "No description available.")}
              style={{ marginRight: "10px" }}
            >
              More Info
            </button>
           
            <button onClick={() => handleReservation(book.id)} disabled={isReserved}>
        {isReserved ? "Book Reserved" : "Reserve Book"}

            </button>
     </>))
)}
</>  
)



}