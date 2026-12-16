import Iam from "./Iam";
import Nav from "../Components/Nav";
import AboutMe from "./Aboutme";
import Cursor from "../Components/Cursor";
import Skills from "./Skills";
import MyWork from "./MyWork";
import Footer from "./Footer";
import ScrollToTop from "../Components/ScrollToTop";
import WindowCurtain from "../Components/WindowCurtain";
export default function Home() {
  return (
    <div>
      <WindowCurtain />
      <ScrollToTop />
      <Cursor />
      <Nav />
      <Iam />
      <AboutMe />
      <Skills />
      <MyWork />
      <Footer />
    </div>
  );
}
