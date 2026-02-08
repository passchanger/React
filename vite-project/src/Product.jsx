import "./Product.css";
import Price from "./Price";
import Image from "./image";

function Product({ title, idx }) {
  let prices = ["1299", "34000", "1276", "4532"];
  let images = [
    "https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/258454_0_1bdnWCNcL.png?updatedAt=1758555097829",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfrBhc36q00zGhjxroKbeS5Fsp7r02dcdafQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZuzo2U6-XkpqPdaNeViOB1cjNM2z0KcW-5A&s",
    "https://www.portronics.com/cdn/shop/products/1_afb1dad0-dbf2-4dab-8c4f-a64d73cd6446.jpg?v=1653546618",
  ];
  <h5>Price</h5>;
  let styles = {
    border: "2px solid black",
    borderRadius: "10px",
    width: "250px",
    height: "250px",
    textAlign: "center",
  };
  return (
    <div className="Product" style={styles}>
      <h3>{title}</h3>
      <Image src={images[idx]} />
      <Price prices={prices[idx]} />
    </div>
  );
}
export default Product;
