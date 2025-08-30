import React from 'react';
import PropTypes from 'prop-types';

const ProfileCard = (props) => {
    return (
        <div className='profile-card'>
            <img src={props.image} alt={props.name} style={{ width: '100%', borderRadius: '10px' }} />
            <h3>This is ProfileCard Component</h3>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Location: {props.location}</p>
        </div>
    )
}

ProfileCard.propTypes = {
    name: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
    location: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired
};

export default ProfileCard;