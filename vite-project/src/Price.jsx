export default function Price({ prices }) {
  let styles = {
    backgroundColor: "#e0c367",
    textAlign: "center",
    margin: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
  };
  return (
    <div style={styles}>
      <span>{prices}</span>
    </div>
  );
}
