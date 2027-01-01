import Card from "./Card"

const users = [
    { id: 1, name: "Sokha" },
    { id: 2, name: "Dara" },
    { id: 3, name: "Sreypov" },
    { id: 4, name: "Vanna" },
    { id: 5, name: "Bopha" }
];

function getUserId(id) {
    console.log(users.find((user)=>user.id == id))
}

const Users = () => {

    return <>
        {
            users.map((user) => <Card key={user.id} {...user} getId={getUserId} />)
        }
    </>
}

export default Users