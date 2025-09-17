
import React from "react";
import { FlexboxContext } from "./Flexbox";
import classNames from "classnames";

export default function FlexboxContainers(){
    const {flexDirection, flexJustify, flexAlign} = React.useContext(FlexboxContext)

    const outerClasses = classNames('outer-container', 'justify-center')
    const flexColumn  = classNames('flex-column', 'flex-container', flexDirection, flexJustify, flexAlign)
    const codeColumn = classNames('code', 'code-column')

    function stripStyle(strip, classApplied){
        return classApplied.replace(strip, "")
    }

    return (
        <div className={outerClasses}>
            <div className={flexColumn}>
                <div>😎</div>
                <div>😺</div>
                <div>❌</div>
            </div>
            <div className={codeColumn}>
                <code>
                    <div>flex-direction: {stripStyle('direction-', flexDirection)}</div>
                    <div>justify-content: {stripStyle('justify-', flexJustify)}</div>
                    <div>align-items: {stripStyle('align-', flexAlign)}</div>
                </code>
                
            </div>
        </div>
    )
}