import Product from "./Product";
function ProductCard() {
  let styles = {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div style={styles}>
      <Product title="Logitech Mx Master" idx={0} />
      <Product title="Apple Pencil (2nd Gen)" idx={1} />
      <Product title="ZebRonics zeb-Transformer" idx={2} />
      <Product title="Petronics tod 23" idx={3} />
    </div>
  );
}
export default ProductCard;
