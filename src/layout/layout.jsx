import React from 'react'
import { Outlet } from 'react-router-dom'

const layout = () => {
  return (
    <div className='flex items-center justify-center w-full'>
      <div className="max-w-7xl w-full">
        <Outlet />
      </div>
    </div>
  )
}

export default layout