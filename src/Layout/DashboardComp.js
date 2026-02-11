import React from 'react'
import { Outlet } from 'react-router-dom'
import RahulComp from '../components/task/RahulComp';
import FriendComp from '../components/task/FriendComp';
import NavComp from './NavComp'
import CounterComp from '../components/task/CounterComp';
import ToggleImage from '../components/task/SingleToggleComp';
import MultiToggleComp from '../components/task/MultiToggleComp';

const DashboardComp = () => {
  return (
    <div className='container'>
      {/* <h2> Dashboard </h2> */}

      <div className='card bordr-primary'>
        <div className='card-header border-primary'>
          <NavComp />

        </div>
        <div className="card-body border-primary">
          <Outlet />
        </div>
        <div className="card-footer border-primary">
          card footer
        </div>
        <div>
          <RahulComp 
                      fname="mani" 
                      lname="c" 
                      email="mani@example.com" 
                      contact="9876543210" 
                      city="Chennai" 
                    />

            <FriendComp 
            fname="tiru" 
            lname="k" 
            email="tiru@example.com" 
            contact="9876543211" 
            city="Andhra" 
          />

     
          <CounterComp />

          <ToggleImage />
          <MultiToggleComp />
        </div>

      </div>
    </div>
  );
}

export default DashboardComp