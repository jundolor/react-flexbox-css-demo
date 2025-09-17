import React from "react";

export default function useFlexbox({initDirection, initJustify, initAlign}){
    console.log(initDirection)
    console.log(initJustify)
    console.log(initAlign)
    const [flexDirection, setFlexDirection] = React.useState(initDirection)
    const [flexJustify, setFlexJustify] = React.useState(initJustify)
    const [flexAlign, setFlexAlign] = React.useState(initAlign)

    function assignFlexDirection(selectedDirection){
        setFlexDirection(selectedDirection)
    }

    function assignFlexJustify(selectedJustify){
        setFlexJustify(selectedJustify)
    }

    function assignFlexAlign(selectedAlign){
        setFlexAlign(selectedAlign)
    }

    return [flexDirection, assignFlexDirection, flexJustify, assignFlexJustify, flexAlign, assignFlexAlign]
}