import React, { useEffect, useState } from "react";
import Link from "next/link";


const Letras = () => {

  const [letras, setLetras] = useState([])

  useEffect(() => {
      async function fetchData() {
        
        const response = await fetch('/letras.json');
        if (!response.ok) {
          return <div>Error al cargar el contenido.</div>;
        }
        const data = await response.json();
        setLetras(data);
        
        
      }
      fetchData()
  }, [])

  return (
    <div>
      <h2 className="major">Letras</h2>

        {letras.map((nota, index) => (<Link href={`/letra/${nota.slug}`} key={index}>
              <h4>{nota.title} - {nota.authors.join(", ")}</h4>
          </Link>
        ))}

    </div>
  );
};

export default Letras;