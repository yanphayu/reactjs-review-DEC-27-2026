import { useState } from "react";
import UserCard from "./UserCard"
import './user.css'

const Users = () => {

    const [users, setUser] = useState([
        { id: 1,img: "https://i.pinimg.com/originals/11/6b/b4/116bb45d957386e694b4ecbe8b720eba.gif", name: "John", age: 20 },
        { id: 2,img: "https://i.pinimg.com/originals/f5/01/b8/f501b81d4d7aa53a6b559db74511a2b1.gif", name: "David", age: 22 },
        { id: 3,img: "https://i.pinimg.com/originals/c0/62/44/c062448db69e0c5d7f24e838526088f4.gif", name: "Sarah", age: 19 },
        { id: 4,img: "https://i.pinimg.com/originals/88/a2/37/88a2374559e2e8bd931ac0378f013c23.gif", name: "Michael", age: 25 },
        { id: 5,img: "https://i.pinimg.com/originals/dd/bc/bd/ddbcbdf09c87b98cd81f33e6534e34e6.gif", name: "Emma", age: 21 }
    ]);

    function getUserId(id) {
        // console.log(id);
        const filterUsers = users.filter(function(user){
            return user.id != id;
        })

        setUser(filterUsers);
    }

    function handleClick(){
        setUser([]);
    }

    return <div className="users-container">
        {/* <UserCard /> */}
        {
            users.map(function (user) {
                return <UserCard key={user.id} {...user} getId={getUserId}/>
            })
        }
        {
            users.length > 0 && 
            <button onClick={handleClick}>Remove All</button>
        }
    </div>
}

export default Users