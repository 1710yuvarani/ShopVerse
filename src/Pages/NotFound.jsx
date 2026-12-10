import EmptyState from "../Components/EmptyState";
import NotFoundError from "../assets/EmptyDisplay/NotFoundError.png";


function NotFound(){
  return(
    <div className="container my-4">
      <EmptyState 
        image={NotFoundError}
        title="404 - Page Not Found"
        description="Oops! The page you are looking for doesn't exist."
        buttonText="Back to Home"
        link="/"
      />
    </div>
  )

}
export default NotFound;