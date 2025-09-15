import Product from "./Product";

// componente Products se encarga de mostrar una lista de los Product
const Products = ({ products }) => {
  return (
    <div>
      <h2>Lista de productos</h2>

      {products.map((prod, index) => (
        <Product key={index} name={prod} />
      ))}
    </div>
  );
};

export default Products;
