import { useState } from "react";

const InputToChange = () => {

    const [text, setText] = useState("");

    function handleChange(e) {
        setText(e.target.value);
    }

    return <>
        <p>&nbsp;{text}</p>
        <input onChange={handleChange} value={text} placeholder="typing..."/>
        <button onClick={
            function () {
                setText("");
            }
        }>Clear</button>
    </>;
}

export default InputToChange