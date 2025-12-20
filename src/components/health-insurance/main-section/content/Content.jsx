import "./Content.css";

function Content({ item }) {
  return (
    <div className="item-container">
      <div
        className={
          "d-flex gap-5 align-items-center " +
          (item.direction === "right" ? "flex-row-reverse" : "")
        }
      >
        <img src={item.image} alt={item.heading} />
        <div>
          <h2>{item.heading}</h2>
          <p>{item.info}</p>
        </div>
      </div>
    </div>
  );
}

export default Content;
