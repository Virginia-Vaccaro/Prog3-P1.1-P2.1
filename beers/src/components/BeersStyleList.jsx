const BeersStyleList = ({ beers }) => {
  //mostrar por pantalla solo los estilos de cerveza que hay en la lista
  // puedo crear un arreglo vacío "styles" y en él agregar los estlidos
  // de cervezas, no repetidos
  const styles = [];
  // forEach
  // includes
  // push
  beers.forEach((beer) => {
    if (!styles.includes(beer.beerStyle)) {
      styles.push(beer.beerStyle);
    }
  });
  return (
    <div>
      <h2>Estilos de cervezas</h2>
      <ul>
        {styles.map((style, index) => (
          <li key={index}>{style}</li>
          // style hace referencia a cada elemento del array
          // index es el índice del elemento en el array
        ))}
      </ul>
    </div>
  );
};

export default BeersStyleList;
