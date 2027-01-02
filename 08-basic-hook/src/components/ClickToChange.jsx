import { useState } from "react";

const obj = {
    name: "Yan Phayu",
    age: 19,
    job: "Teacher"
}

const ClickToChange = () => {

    const [user, setUser] = useState(obj);

    function handleClick() {
        setUser({ ...obj,age: Math.floor(Math.random()*10),job: "IT Manager" })
    }

    return <>
        <h2>Name: {user.name}</h2>
        <h3>Age: {user.age}</h3>
        <h3>Job: {user.job}</h3>
        <button onClick={handleClick}>Change</button>
    </>;
}

export default ClickToChange