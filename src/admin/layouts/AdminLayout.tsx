import React from 'react'
import { Outlet } from 'react-router'

const AdminLayout = () => {
    return (
        <div className='bg-blue-500'>
            hola mundo


            <Outlet />
        </div>
    )
}

export default AdminLayout
