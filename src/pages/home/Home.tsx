import Navbar from "../../components/navbar/Navbar";
import RowOneSection from "./row-one-section/RowOneSection";
import RowThreeSection from "./row-three-section/RowThreeSection";
import RowtwoSection from "./row-two-section/RowtwoSection";
import RowFourSection from "./row-four-section/RowFourSection";
import RowFiveSection from "./row-five-section/RowFiveSection";
import RowSixSection from "./row-six-section/RowSixSection";
import RowSevenSection from "./row-seven-section/RowSevenSection";
import RowEightSection from "./row-eight-section/RowEightSection";
import RowNineSection from "./row-nine-section/RowNineSection";
import RowTenSection from "./row-ten-section/RowTenSection";
import Footer from "../../components/footer/Footer";



const Home = () => {
    return (
        <div>
            <Navbar />
            <RowOneSection />
              <RowtwoSection />
               <RowThreeSection />
               <RowFourSection />
               <RowFiveSection />
               <RowSixSection />
               <RowSevenSection />
               <RowEightSection />
               <RowNineSection />
               <RowTenSection />
               <Footer />
        </div>
    )

}

export default Home;