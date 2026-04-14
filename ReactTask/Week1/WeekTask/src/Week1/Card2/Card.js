import "./Card.css"
function Card(props){
    const{assets}=props
    return (
     <div className="product-card">
      <div className="card-header">
        <img src={assets.Link} alt="Soup Icon" />
        <h3>{assets.Title}</h3>
      </div>

      <div className="card-body">
        <p>
          Delicious hot {assets.Title} made with fresh ingredients and rich flavor.
        </p>
       <div className="star-rating"  ></div>
        <button>Buy</button>
      </div>
    </div>
    )
}

export default Card