import Featured from "../components/Featured";
import Articles from "../components/Articles";
import Categories from "../components/Categories";
import Band from "../components/Band";
import Newsletter from "../components/Newsletter";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Home = () => {
  return (
    <>
     <Header/>
     <main>
       <Hero/>
       <Featured/>
       <Articles/>
      <Categories/>
      <Band/>
      <Newsletter/>
      </main>
     <Footer/>
    </>
  );
};

export default Home;