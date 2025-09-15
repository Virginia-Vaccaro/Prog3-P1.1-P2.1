const AvailableBeers = ({ beers }) => {
  // filtrar las cervezas por disponibilidad y mostrarlas en una lista
  const availableBeers = beers.filter((beer) => beer.available);

  return (
    <div>
      <h2>Cervezas Disponibles</h2>
      <ul>
        {availableBeers.map((beer) => (
          <li key={beer.id}>
            {beer.beerName} -Estilo: {beer.beerStyle}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AvailableBeers;
