import React from "react";
import { FlexboxContext } from "./Flexbox";

export default function FlexboxJustifySelection(){
    const {flexJustify, assignFlexJustify} = React.useContext(FlexboxContext)

    function passFlexJustify(e){
        const selectedJustify = e.target.value
        assignFlexJustify(selectedJustify)
    }

    return (
        <section>
            <label htmlFor="flexJustify">Select Flex Justify</label>
            <select id="flexJustify" name="flexJustify" defaultValue={flexJustify} onChange={passFlexJustify}>
                <option value="justify-start">start</option>
                <option value="justify-center">center</option>
                <option value="justify-end">end</option>
                <option value="justify-space-around">space-around</option>
                <option value="justify-space-evenly">space-evenly</option>
                <option value="justify-space-between">space-between</option>
            </select>
        </section>
    )

}