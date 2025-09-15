import { useState } from "react";

const NewBeer = ({ onAdd }) => {
  const [form, setForm] = useState({
    beerName: "",
    beerStyle: "",
    price: "",
    available: true,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    // hago destructuring de e.target para traerme todos los atrubutos (name, value...)
    // así luego puedo comparar que tipo de dato estoy escuchando y como guardarlo
    //en el form
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      // si el input es un checkbox entonces guardamos un booleano (true o false), si no
      // guardamos el value del input
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // hacemos algunas validaciones
    const beerName = form.beerName.trim();
    ("");
    const beerStyle = form.beerStyle.trim();
    const priceNum = Number(form.price);

    if (!beerName || !beerStyle || priceNum <= 0) {
      setError("Falta completar nombre, estilo o precio (mayor a 0)");
      return;
    }

    // le paso al componente padre, a traves de onAdd, el objeto con la nueva
    // cerveza que espera recibir
    onAdd({
      beerName,
      beerStyle,
      price: priceNum,
      available: form.available,
    });

    // limpiamos el form
    setForm({ beerName: "", beerStyle: "", price: "", available: true });
    setError("");
  };

  // tiene que devolver un formulario para agregar una nueva cerveza
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Nombre:
          <input
            name="beerName"
            type="text"
            value={form.beerName}
            onChange={handleChange}
          />
        </label>
        <label>
          Estilo:
          <input
            name="beerStyle"
            type="text"
            value={form.beerStyle}
            onChange={handleChange}
          />
        </label>
        <label>
          Precio (USD):
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            min="0"
          />
        </label>
        <label>
          Disponible:
          <input
            name="available"
            type="checkbox"
            value={form.available}
            onChange={handleChange}
          />
        </label>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit"> Agregar cerveza</button>
      </div>
    </form>
  );
};

export default NewBeer;
