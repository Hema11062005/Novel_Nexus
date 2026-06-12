import Hero from "../../components/Hero/Hero";
import FeaturedBooks from "../../components/FeaturedBooks/FeaturedBooks";
import Categories from "../../components/Categories/Categories";
import BestSellers from "../../components/BestSellers/BestSellers";

function Home() {
    return (
    <>
        <Hero />
        <FeaturedBooks />
        <Categories />
        <BestSellers/>
    </>
    );
}

export default Home;