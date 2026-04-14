import "./card.css"
function Card( props){
    const{work}=props
    return(
        <>
        <div className="Card">
            <img src={work.Image} alt={work.Name}/>
            <div className="Main">
            
                    <b>{work.Name}<br/>{work.Year}<br/>{work.Brand}<br/>{work.Price}</b>
                    <b className="button">+</b>
                
            </div>
        </div>
        </>
    )
}

export default Card