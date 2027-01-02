import { useState } from "react"

const BasicToggle = () => {

    const [isShow,setIsShow] = useState(true);

    function handleClick(){
        setIsShow(p => !p);
    }

    return <>
        {/* {
            isShow && <h3>Yan Phayu</h3>
        } */}
        <h3>
            {isShow? "Yan Phayu" : "Name..."}
        </h3>
        <button onClick={handleClick}>Show/Hide</button>
    </>
}

export default BasicToggle