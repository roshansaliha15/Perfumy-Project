import one from "../assests/images/One.jpg"
import two from "../assests/images/two.jpg"
import three from "../assests/images/three.jpg"
import four from "../assests/images/four.jpg"


//Product Component
function Product() {
  return (
    <div class="products">

      <div class="box">
        <img src={one} alt="fogg image"></img>
          <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
      </div>

      <div class="box">
        <img src={two} alt="fogg image"></img>
          <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
      </div>

      <div class="box">
        <img src={three} alt="Designs Club"></img>
          <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
      </div>

      <div class="box">
        <img src={four} alt="Designs Club"></img>
          <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
      </div>

    </div>
  )
}

export default Product