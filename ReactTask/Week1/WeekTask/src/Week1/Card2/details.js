import dosa from '../Assets/dosa.jpg'
import idly from '../Assets/idly.jpg'
import sambar from '../Assets/sambar.jpg'
import soup from '../Assets/soup.jpg'

import "./details.css"
import Card  from './Card'
// const Assets = [dosa, idly, sambar, soup];
const Assets = [{Link:dosa,Title:"Dosa"},
     {Link:idly,Title:"Idly"},
     {Link: sambar,Title:"Sambar"},
     {Link: soup,Title:"Soup"}];



function Details(){
    return(
        <div className='collection'>
             {Assets.map((asset, index) => (    
        <Card key={index} assets={asset} />
      ))}
        </div>
    )
}

export default Details