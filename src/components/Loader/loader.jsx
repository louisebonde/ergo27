import "./loader.css";
function Loader({ text }) {
  return (
    <section className="container">
      <div className="loader">
        <h3> {text} ...</h3>
      </div>
    </section>
  );
}

export default Loader;
