import { useEffect, useState } from "react";
import Image from "next/image";


const Autores = () => {

  const [autores, setAutores] = useState([])


  useEffect(() => {
      async function fetchData() {
        
        const response = await fetch('/autores.json');
        if (!response.ok) {
          return <div>Error al cargar el contenido.</div>;
        }
        const data = await response.json();
        setAutores(data);
        
        
      }
      fetchData()
  }, [])

  return (
    <div>
      <h2 className="major">Autores</h2>
        <div className="card-container">
          {autores.map((card, index) => (
            <a href={card.url} key={index} target="_blank" rel="noopener noreferrer">
              <div className={`card ${index % 2 === 0 ? 'right' : 'left'}`}>
                <div className="card-content">
                  <h3>{card.name} {card.apodo && `(${card.apodo})`}</h3>
                  <h5>{card.provincia}</h5>
                  <span className="sm">{card.ocupaciones.join(', ')}</span>
                </div>
                <div className="card-image">
                  <Image src={card.image} alt={card.name} layout="responsive" width={1000} height={1000} />
                </div>
              </div>
            </a>
          ))}
        </div>
    </div>
  );
};

export default Autores;