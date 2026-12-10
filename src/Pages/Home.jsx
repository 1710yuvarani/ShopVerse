import Banner from "../Components/Banner";
import BudgetDeals from "../Components/BudgetDeals";
import Category from "../Components/Category";
import Deals from "../Components/Deals";


function Home(){
  return(
    <div>
      <Category />
      <Banner />
      <Deals />
      <BudgetDeals />
      
    </div>
  )

}
export default Home;