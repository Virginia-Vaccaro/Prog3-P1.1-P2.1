const BeerStyleCounter = ({ beers }) => {
  // podemos hacer un filter para filtrar las cervezas por su estilo
  // Red e IPA, aplicar length , eso lo guardamos en una variable
  const redCount = beers.filter((beer) => beer.beerStyle == "Red").length;
  const ipaCount = beers.filter((beer) => beer.beerStyle == "IPA").length;

  return (
    <div>
      <h2>Cantidad de cervezas Red e IPA</h2>
      <p>Estilo Red: {redCount}</p>
      <p>Estilo IPA: {ipaCount}</p>
    </div>
  );
};

export default BeerStyleCounter;
