import Navbar from "../../components/navbar/Navbar"
import Homepage from "../../components/Homepage/homepage"
import Card from "../../components/Cards/Card"
import ColumnsSection from "../../components/ColumnsSection/Columns"
import SupportSection from "../../components/SupportSection/SupportSection"

import "./home.css"


 const Home = () => {

return(

<div>
<Navbar />
<Homepage/>
<Card/>
<ColumnsSection/>
<SupportSection/>

</div>
)
}

export default Home