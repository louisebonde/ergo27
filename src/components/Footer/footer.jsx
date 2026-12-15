import "./footer.css";

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="grid_1-1-1">
          <div>
            <h3>Kontakt</h3>
            <p> Ergoterapeutforeningen</p>
            <p>Nørre Voldgade 90</p>
            <p>1358 København K</p>
          </div>
          <div>
            <p>
              Telefon: <a href="tel:88826270">8882 6270</a>
            </p>
            <p>Mandag til torsdag kl. 10.00 - 15.00</p>
            <p>Fredag kl. 10.00 - 13.30</p>
          </div>
          <p>
            Skriv til <a href="mailto:etf@etf.dk">etf@etf.dk</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
