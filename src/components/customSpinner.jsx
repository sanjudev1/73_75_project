import React, { useEffect } from 'react'
import { Audio, DNA } from 'react-loader-spinner'

export function CustomSpinner() {
    useEffect(()=>{

        return  ()=>{console.log("expiredddddd")}
    },[])

    return (
        <DNA
            visible={true}
            height="80"
            width="80"
            ariaLabel="dna-loading"
            wrapperStyle={{}}
            wrapperClass="dna-wrapper"
        />
    )
}