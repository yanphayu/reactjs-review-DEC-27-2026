const UserCard = ({ name, age, img, id, getId }) => {

    function handleClick() {
        getId(id);
    }

    return <div className="card">
        <div>
            <img src={img} />
            <h3>{name}</h3>
        </div>
        <p>{age} years old</p>
        <button onClick={handleClick}>Remove</button>
    </div>
}

export default UserCard