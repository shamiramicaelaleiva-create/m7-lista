export default function List({ peliculas }) {
  return (
    <div>
      {peliculas.map((peli, index) => (
        <div key={index}>
          <h3>{peli.titulo}</h3>
          <p>{peli.año}</p>
          <span>{peli.genero}</span>
          <hr />
        </div>
      ))}
    </div>
  );
}