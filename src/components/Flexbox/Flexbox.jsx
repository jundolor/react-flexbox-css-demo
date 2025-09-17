import React from "react"
import useFlexbox from "../../hooks/useFlexbox"

const FlexboxContext = React.createContext()
export { FlexboxContext }

export default function Flexbox({children}){
    const [
        flexDirection, 
        assignFlexDirection, 
        flexJustify, 
        assignFlexJustify, 
        flexAlign, 
        assignFlexAlign

    ] = useFlexbox({
        initDirection: 'direction-column',
        initJustify: 'justify-start', 
        initAlign: 'align-start'

    })

    return (
        <FlexboxContext.Provider 
        value={{
            flexDirection, 
            assignFlexDirection, 
            flexJustify, 
            assignFlexJustify, 
            flexAlign, 
            assignFlexAlign
        }}>
            {children}
        </FlexboxContext.Provider>
    )
}
