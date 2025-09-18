import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Search } from '../pages/search';


export function Characters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://hp-api.onrender.com/api/characters')
      .then(response => {
        setCharacters(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error al obtener personajes:', err);
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error al cargar: {error.message}</p>;

  return (
    <div className=''>
      <Search></Search>

      <div class="canva">
        {characters.map((char, index) => (
          <div key={index} className="card">
            <div class="card-bottom"><h3 className="name">{char.name}</h3></div>
            <div class="card-top">{char.image && <img src={char.image} alt={char.name} className="imagen" />}</div>
            <div class="card-bottom">  <p>{char.house} - {char.species}</p> </div>
          </div>
        ))}

      </div>
  </div>

      );
}

