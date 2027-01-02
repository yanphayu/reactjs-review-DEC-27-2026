import BasicToggle from "./components/BasicToggle"
import ClickToChange from "./components/ClickToChange"
import InputToChange from "./components/InputToChange"
import SetTimeout from "./components/SetTimeout"
import Users from "./components/Users"
import UseState from "./components/UseState"

const App = () => {
    return <>
        <UseState />
        <ClickToChange/>
        <InputToChange/>
        <SetTimeout/>
        <Users/>
        <BasicToggle/>
    </>
}


export default App