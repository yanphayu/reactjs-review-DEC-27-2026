const users = [
    'Yan Phayu',
    'Yan Vannak',
    'Yan Oufy',
    'Yan Seavnean'
];

function User() {
  return <>
    {
        users.map(function(user){
            return <h3>{user}</h3>
        })
    }
  </>;
}

export default User