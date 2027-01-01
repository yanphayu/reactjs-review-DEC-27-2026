import './poster.css'

function Poster({img,name,message}) {
    return <div className="profile">
        <img src={img} alt="my image" />
        <h1>{name}</h1>
        <p>{message}</p>
    </div>
}

export default Poster