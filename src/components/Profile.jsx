import React from "react";

const Profile = ({name,age}) => {
    return (
        <div>
            <h3>This is Profile Component</h3>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
        </div>
    )
}

export default Profile;