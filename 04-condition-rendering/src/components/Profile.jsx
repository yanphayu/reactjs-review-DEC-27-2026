import Auther from "./Auther";
import Image from "./Image";
import Message from "./Message";

function Profile() {
  return <div className="profile">
    <Image/>
    <Auther/>
    <Message/>
  </div>;
}

export default Profile