const Card = ({ id, name, getId }) => {

    // function handleClick(){
    //     getId(id)
    // }

    return <div className="card">
        <h3>{name}</h3>
        {/* <button onClick={handleClick}>Click</button> */}
        {/* <button onClick={
            function(){
                getId(id);
            }
        }>Click</button> */}
        <button onClick={() => getId(id)} >Click</button>
        <hr />
    </div>
}

export default Card