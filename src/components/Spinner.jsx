import "./Spinner.css"
import { AppContext } from "../context/AppContext";
import { useContext } from "react";

function Spinner(){
     const { loadingMessage } = useContext(AppContext);
    return(<div className="spinner-conatiner">
        <div class="lds-ripple"><div></div><div></div></div>
        <br/>
        <h2>{loadingMessage ? loadingMessage : "Loading..."}</h2>
    </div>)
}

export default Spinner