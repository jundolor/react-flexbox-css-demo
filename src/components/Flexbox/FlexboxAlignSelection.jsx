import React from "react";
import { FlexboxContext } from "./Flexbox";

export default function FlexboxAlignSelection(){
    const {flexAlign, assignFlexAlign} = React.useContext(FlexboxContext)

    function passFlexAlign(e){
        const selectedAlign=e.target.value 
        assignFlexAlign(selectedAlign)
    }

    return (
        <section>
            <label htmlFor="flexAlign">Select Flex Align</label>
            <select id="flexAlign" name="flexAlign" defaultValue={flexAlign} onChange={passFlexAlign}>
                <option value="align-start">start</option>
                <option value="align-center">center</option>
                <option value="align-end">end</option>
            </select>
        </section>
    )
}