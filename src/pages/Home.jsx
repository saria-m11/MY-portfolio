import About from "../components/About/About"
import Contact from "../components/Contact/Contact"
import Hero from "../components/Hero/Hero"
import Projects from "../components/Projectss/Projects"
import Risk from "../components/Risk/Risk"
import Education from "../components/Education/Education"
import Footer from "../components/Footer/Footer"
import ScrollToTop from "../components/ScrollToTop/ScrollToTop"


const Home = () => {
    return (
        <>
            <Hero id="home" />
            <About id="about" />
            <Education id="education" />
            <Risk />
            <Projects id="projects" />
            <Contact id= "contact" />
            <ScrollToTop />
        </>
    )
}

export default Home
