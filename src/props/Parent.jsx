import React from "react";
import Child from "./Child.jsx";

const Parent = () => {
    return (
        <div>
            <Child name="satyam" age={19} />
        </div>
    );
}

export default Parent;