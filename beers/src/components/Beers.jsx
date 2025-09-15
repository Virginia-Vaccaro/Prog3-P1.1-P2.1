import { useState } from "react";
import AvailableBeers from "./AvailableBeers";
import BeerList from "./BeerList";
import BeersStyleList from "./BeersStyleList";
import BeerStyleCounter from "./BeerStyleCounter";
import ChangeDollar from "./ChangeDollar";
import NewBeer from "./NewBeer";

const beers = [
  { id: 1, beerName: "American", beerStyle: "IPA", price: 3, available: true },
  { id: 2, beerName: "Argenta", beerStyle: "IPA", price: 4, available: false },
  { id: 3, beerName: "Irish", beerStyle: "Red", price: 4, available: true },
  { id: 4, beerName: "Scotish", beerStyle: "Red", price: 3, available: true },
  {
    id: 5,
    beerName: "DeEssoCiTratta",
    beerStyle: "APA",
    price: 3,
    available: true,
  },
  { id: 6, beerName: "Santa APA", beerStyle: "APA", price: 3, available: true },
  { id: 7, beerName: "German", beerStyle: "Pilsen", price: 1, available: true },
  {
    id: 8,
    beerName: "London Porter",
    beerStyle: "Porter",
    price: 2,
    available: false,
  },
  {
    id: 9,
    beerName: "Scotish ALE",
    beerStyle: "Red",
    price: 5,
    available: false,
  },
];

// crear el componente funcional

const Beers = () => {
  const [dolar, setDolar] = useState(1200);
  const [showChangeDollar, setShowChangeDollar] = useState(true);
  const [newBeers, setNewBeers] = useState(beers);

  const handleAddBeer = (newBeer) => {
    // esta función me va a traer del componente hijo (NewBeer) el objeto con la info de
    // la nueva cerveza agregada
    // y se encargará de setear el estado del arreglo actual
    const beerData = {
      ...newBeer,
      id: Math.random(),
    };

    setNewBeers((oldArray) => [...oldArray, beerData]);
  };

  return (
    <div>
      <h1>Change Dollar</h1>
      <button onClick={() => setShowChangeDollar(!showChangeDollar)}>
        {showChangeDollar ? "Ocultar ChangeDollar" : "Mostrar ChangeDollar"}
      </button>
      {showChangeDollar && <ChangeDollar dolar={dolar} onChange={setDolar} />}
      <h1>Formulario para agregar cervezas</h1>
      <NewBeer onAdd={handleAddBeer} />
      <h1>EJERCICIO 1</h1>
      <BeerList beers={newBeers} dolar={dolar} />
      <h1>EJERCICIO 2</h1>
      <AvailableBeers beers={newBeers} />
      <h1>EJERCICIO 3</h1>
      <BeerStyleCounter beers={newBeers} />
      <h1>EJERCICIO 4</h1>
      <BeersStyleList beers={newBeers} />
    </div>
  );
};

export default Beers;
