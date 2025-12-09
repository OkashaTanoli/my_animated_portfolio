import React from 'react'
import './copyright.css'

function CopyRight() {
    return(
        <div className='copyRight'>
            Copyright © {new Date().getFullYear()}. All rights are reserved
        </div>
    )
}

export default CopyRight;
