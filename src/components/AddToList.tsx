import { useState } from "react";
import React from "react";
import { IState as Props } from "../App";

interface IProps {
    people: Props["people"]
    setPeople: React.Dispatch<React.SetStateAction<Props["people"]>>
}
const AddToList: React.FC<IProps> = ({ people, setPeople }) => {
    const [input, setInput] = useState({
        name: "",
        age: "",
        note:"",
        linkedIn:""
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>):void =>{
        setInput({
            ...input,
            [e.target.name]: e.target.value
        })
    }

    const handleClick = ():void =>{
        if (
            !input.name || !input.age || !input.linkedIn
        ){
            return
        }

        setPeople([
            ...people,
            {
                name: input.name,
                age: parseInt(input.age),
                linkedIn: input.linkedIn,
                note: input.note
            }
        ]);

        setInput({
            name: "",
            age: "",
            note: "",
            linkedIn: ""
        })
    }

    return (
        <div className ="AddToList">
            <input
            type="text"
            placeholder="Name"
            className="AddToList-input"
            value={input.name}
            onChange={handleChange}
            name="name"
            />
            <input
            type="text"
            placeholder="Age"
            className="AddToList-input"
            value={input.age}
            onChange={handleChange}
            name="age"

            />
            <input
            type="text"
            placeholder="LinkedIn"
            className="AddToList-input"
            value={input.linkedIn}
            onChange={handleChange}
            name="linkedIn"

            />
            <textarea
            placeholder="Notes"
            className="AddToList-input"
            onChange={handleChange}
            value={input.note}
            name="note"
            />
            <button
            className="AddToList-btn"
            onClick={handleClick}>
                Add To List
            </button>
        </div>
    )
}

export default AddToList