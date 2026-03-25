import React from 'react'


function ColorChangeButton (props) {
    return (
        <button className={props.color} onClick={ () => props.setColor( props.color) }>
            {props.color}
            {console.log(props)}
        </button>
    )
}

export default ColorChangeButton