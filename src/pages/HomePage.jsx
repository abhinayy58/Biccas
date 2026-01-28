import Banner from "../components/Home/Banner";
import Feature from "../components/Home/Feature";
import Rating from "../components/Home/Rating";

const Home = () => {
  return (
    <div>
      <div className="bg-brand-gradient page-container text-text-active">
        <Banner />
      </div>

      <Rating />
      <Feature />
    </div>
  );
};

export default Home;
