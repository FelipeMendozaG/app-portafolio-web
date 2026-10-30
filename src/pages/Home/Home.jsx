import ContactInfo from "../../components/ContactInfo";
import MyBanner from "../../components/MyBanner";
import MyFooter from "../../components/MyFooter";
import MyModal from "../../components/MyModal";
import AboutMe from "../AboutMe/AboutMe";
import Experience from "../../components/Experience";
import Proyects from "../Proyects/Proyects";

const Home = () => {
    return (
        <>
            <MyBanner />
            <AboutMe />
            <Experience />
            <Proyects />
            <MyModal />
            <ContactInfo />
            <MyFooter />
        </>
    );
};

export default Home;
