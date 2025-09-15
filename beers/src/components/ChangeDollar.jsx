const ChangeDollar = ({ dolar, onChange }) => {
  const handleChange = (e) => {
    //detecta cambios en el input
    const valor = Number(e.target.value);
    // actualizamos el estado
    onChange(valor);
  };

  return (
    <div>
      <label>
        1 USD por:
        <input type="number" min="0" value={dolar} onChange={handleChange} />
        ARS
      </label>
    </div>
  );
};

export default ChangeDollar;
