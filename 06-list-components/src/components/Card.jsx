import './card.css'

const Card = ({ img, brand, des, price }) => {

    return <div className="card">
        <img src={img} alt={brand} />
        <h3>{brand}</h3>
        <p>{des}</p>
        <span>{price}</span>
    </div>
}

export default Card