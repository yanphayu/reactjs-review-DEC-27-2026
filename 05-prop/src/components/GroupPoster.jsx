import Poster from "./Poster"
import './groupPoster.css'

import profile1 from '../assets/profile1.png'
import profile2 from '../assets/profile2.png'
import profile3 from '../assets/profile3.png'
import profile4 from '../assets/profile4.png'

const profiles = [profile1, profile2, profile3, profile4]

function GroupPoster() {
  return <div className="group-poster">
    <Poster img={profiles[0]} name="Yan Phayu" message="Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo, consequatur!" />
    <Poster img={profiles[1]} name="Yan Vannak" message="Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo, consequatur!" />
    <Poster img={profiles[2]} name="Yan Oufy" message="Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo, consequatur!" />
    <Poster img={profiles[3]} name="Yan Seavnean" message="Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo, consequatur!" />
  </div>
}

export default GroupPoster