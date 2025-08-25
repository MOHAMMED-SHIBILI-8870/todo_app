import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((result) => setData(result.quotes)) 
      .catch((error) => console.error("Error fetching:", error));
  }, []);

  return (
    <div>
      <h1 style={{textAlign:"center"}}>Quotes</h1>
      <h1 style={{paddingLeft:"30px"}}>
        <ul>
        {data.slice(0, 10).map((quote) => (
          <li key={quote.id}>
            "{quote.quote}"
          </li>
        ))}
      </ul>
      </h1>
    </div>
  );
}

export default App;

