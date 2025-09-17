import React from "react";
import { FlexboxContext } from "./Flexbox";

export default function FlexboxDirectionSelection(){
    const {flexDirection, assignFlexDirection} = React.useContext(FlexboxContext)

    function passFlexDirection(e){
        const selectedDirection = e.target.value
        assignFlexDirection(selectedDirection)
    }

    return (
        <section>
            <label htmlFor="flexDirection">Select Flex Direction</label>
            <select id="flexDirection" name="flexDirection" defaultValue={flexDirection} onChange={passFlexDirection}>
                <option value="direction-column">column</option>
                <option value="direction-column-reverse">column-reverse</option>
                <option value="direction-row">row</option>
                <option value="direction-row-reverse">row-reverse</option>
            </select>
        </section>
    )
}