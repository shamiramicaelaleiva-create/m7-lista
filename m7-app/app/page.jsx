'use client';

import { useState } from 'react';
import { peliculas } from './data/peliculas';
import SearchBar from './components/SearchBar';
import List from './components/List';

export default function Home() {
  const [query, setQuery] = useState('');
  const [genero, setGenero] = useState('todos');

  const filtradas = peliculas.filter(
    (p) =>
      p.titulo.toLowerCase().includes(query.toLowerCase()) &&
      (genero === 'todos' || p.genero === genero)
  );

  return (
    <main>
      <h1>Lista de películas</h1>

      <SearchBar query={query} setQuery={setQuery} />

      <select
        value={genero}
        onChange={(e) => setGenero(e.target.value)}
      >
        <option value="todos">Todos</option>
        <option value="Sci-Fi">Sci-Fi</option>
        <option value="Drama">Drama</option>
        <option value="Accion">Accion</option>
        <option value="Comedia">Comedia</option>
        <option value="Animacion">Animacion</option>
      </select>

      <p>
        {filtradas.length > 0
          ? `${filtradas.length} resultados`
          : 'No se encontró nada'}
      </p>

      <List peliculas={filtradas} />
    </main>
  );
}