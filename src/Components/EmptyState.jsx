import { Link } from "react-router-dom";
import "../Styles/EmptyCart.css"


function EmptyState(props){
    return(
        <div className="empty-state">
            <img src={props.image} alt={props.title} />
            <h4> {props.title} </h4>
            <p> {props.description} </p>
            <Link to={props.link} className="btn btn-primary">{props.buttonText}</Link>
            

        </div>
    )
}
export default EmptyState;