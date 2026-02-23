import react from 'react';
import './Card.css';

const Card = ({title, imageUrl})=> {

    return(

        <div className="card"> 
        <img src={imageUrl} alt="posters" className='card-image' />  
        <h3 className='card-title'> {title} </h3>         
        </div>
    )
}
export default Card;