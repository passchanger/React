export default function Image({ src }) {
  let styles = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };
  let styless = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "10px 0",
  };
  return (
    <div style={styless}>
      <img src={src} alt="Product" width="150px" style={styles} />
    </div>
  );
}
