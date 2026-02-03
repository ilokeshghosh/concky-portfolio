import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { MdBatteryChargingFull, HiVolumeUp, IoIosWifi, FaFolder, FaReact, MdOutlineFolderSpecial, IoLogoNodejs, LiaHtml5, FaFigma,IoAppsOutline } from './icons/index'
import { IconBase } from 'react-icons'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className=" w-screen h-screen bg-[url(https://ik.imagekit.io/8fgpvoiai/portfolio/ign_astronaut_ywlRAS2NJ.png)] bg-cover bg-center flex flex-col">

        {/* top/header container */}
        <div className='w-full border-2 border-slate-300 py-1 px-2 rounded-3xl flex justify-end'>
          {/* date and time container */}
          <div className='w-1/2 flex justify-end gap-2'>
            <p>Feb 3</p>
            <p>12:20 AM</p>
          </div>

          {/* other buttons */}
          <div className='w-1/2 flex justify-end items-center gap-3'>

            <IoIosWifi size="1.4rem" />
            <HiVolumeUp size="1.4rem" />
            <MdBatteryChargingFull size="1.4rem" />
            {/* <IconBase src></IconBase> */}
          </div>
        </div>

        {/* hero section  */}
        <div className='w-full h-[95%] flex '>
          {/* left */}
          <div className='w-1/3 bg-cover bg-center h-full flex justify-center items-center'>

            <img className='h-full' src="https://ik.imagekit.io/8fgpvoiai/portfolio/image_dR92BxZnz.png" alt="" />
          </div>

          {/* middle */}
          <div className=' w-1/3 my-[5rem] gap-2 flex flex-col items-center'>

            <h2 className=' text-8xl font-bold '>Monday</h2>
            <h3 className='text-xl font-semibold'>February 03 2026</h3>
          </div>


          {/* right */}
          <div className='h-full w-1/3 flex justify-end px-5'>
            {/* item container */}
            <div className='border-2 border-slate-400 my-[6rem] w-18 bg-slate-900 rounded-2xl flex flex-col items-center py-4 gap-2 justify-center'>
              {/* featured project, react project, node project, html project, figma project */}

              {/* Featured Project */}
              <MdOutlineFolderSpecial className='hover:bg-slate-400/30 hover:backdrop-blur-lg rounded-md my-2' size='3rem' color='#FFB534' />

              {/* React Project */}
              <FaReact color="#60a5fa" className='hover:bg-slate-400/30 hover:backdrop-blur-lg rounded-md my-2' size='3rem' />

              {/* node project */}
              <IoLogoNodejs color="#3d9970" className='hover:bg-slate-400/30 hover:backdrop-blur-lg rounded-md my-2' size='3rem' />


              {/* html */}
              <LiaHtml5 color="#e34c26" className='hover:bg-slate-400/30 hover:backdrop-blur-lg rounded-md my-2' size='3rem' />

              {/* figma */}
              <FaFigma color="#f24e1e" className='hover:bg-slate-400/30 hover:backdrop-blur-lg rounded-md my-2' size='3rem' />


              <div className='w-12 h-0.5 bg-slate-300 my-2' ></div>


              {/* capm project, ui5 project,  */}
              <img className='hover:bg-slate-400/30 hover:backdrop-blur-lg rounded-md my-2' width='70%' src="https://cap.cloud.sap/docs/cap-logo.svg" alt="" />
              <img className='hover:bg-slate-400/30 hover:backdrop-blur-lg rounded-md my-2' width='70%' src="https://sapui5.hana.ondemand.com/resources/sap/ui/documentation/sdk/images/sap-ui5-logo.svg" alt="react logo" />


              <div className='w-12 h-0.5 bg-slate-300 my-2' ></div>
              {/* menu */}
              <IoAppsOutline className='hover:bg-slate-400/30 hover:backdrop-blur-lg rounded-md my-2' size='3rem' color='#ffffff' />


            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
