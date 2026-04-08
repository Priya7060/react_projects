import { useState } from 'react'
//import './index.css';


function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
      <div className="w-full h-screen duration-200" style={{backgroundColor: color }}> 
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          <div className="flex flex-wrap justify-center gap-3 shadow-2xl bg-white backdrop-blur-md rounded-full px-4 py-2">
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"olive"}} onClick={() => setColor("olive")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"teal"}} onClick={() => setColor("teal")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"purple"}} onClick={() => setColor("purple")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"navy"}} onClick={() => setColor("navy")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"maroon"}} onClick={() => setColor("maroon")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"gray"}} onClick={() => setColor("gray")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"black"}} onClick={() => setColor("black")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"brown"}} onClick={() => setColor("brown")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"crimson"}} onClick={() => setColor("crimson")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"darkblue"}} onClick={() => setColor("darkblue")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"darkgreen"}} onClick={() => setColor("darkgreen")}></button>
            <button className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-gray-400 active:scale-90 duration-200" style={{backgroundColor:"darkred"}} onClick={() => setColor("darkred")}></button>
          </div>

          <div className="w-full text-center text-white font-semibold text-lg mt-4 drop-shadow-lg">
            Current Color: {color.charAt(0).toUpperCase() + color.slice(1)}
          </div>

        </div>
      </div>

    </>
  )
}

export default App
