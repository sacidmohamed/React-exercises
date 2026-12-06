
import PropTypes from "prop-types";

function UserCard ( {name , email}){
    return (
        <div >
       <h2> {name}</h2>
       <p>{email}</p>
        </div>
    );
};

   UserCard.PropTypes={
    name:PropTypes.string,email:PropTypes.string
};

export default  UserCard;