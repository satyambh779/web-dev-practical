import React from "react";

const Child = (props) => { 
    return (
        <div>
            <p>name: {props.name}</p>
            <p>age: {props.age}</p>
        </div>
    );
}

export default Child;