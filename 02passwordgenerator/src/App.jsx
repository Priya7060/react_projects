import { useState,useCallback,useEffect,useRef } from 'react'


function App() {

  const [length, setLength] = useState(8)
  const[includeNumbers, setIncludeNumbers] = useState(false)
  const[includeCharacters, setIncludeCharacters] = useState(false)
  const[Password, setPassword] = useState("")

  //useref hook
  const passwordRef=useRef(null)

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(Password)
  }, [Password])


  

  const PasswordGenerator=useCallback(()=>{
    let pass=""
    let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(includeNumbers){
      str+="0123456789"
    }
    if(includeCharacters){
      str+="!@#$%^&*()_+"
    }
    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(char)
    } 
    setPassword(pass)

  },[length,includeNumbers,includeCharacters,setPassword])

  useEffect(()=>{
    PasswordGenerator()
  },[length,includeNumbers,includeCharacters,PasswordGenerator])
  

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-white bg-gray-700  ">
        <h1 className="text-white text-center my-3 ">Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input type="text"          
          value={Password} 
          className="outline-none w-full py-1 px-3 bg-amber-50 text-black"
          placeholder="password"
          readOnly
          ref={passwordRef}
          />
          <button 
          onClick={copyPasswordToClipboard}
          className=" hover:bg-pink-400 outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 ">copy</button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input 
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer"
           onChange={(e)=>{setLength(e.target.value)}}
             />
             <label>Length:{length}</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input type="checkbox"
            defaultChecked={includeNumbers} 
            id="numberInput"
            onChange={()=>{
              setIncludeNumbers((prev)=>!prev);
            }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className="flex items-center gap-x-1">
          <input
              type="checkbox"
              defaultChecked={includeCharacters}
              id="characterInput"
              onChange={() => {
                  setIncludeCharacters((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput">Characters</label>
         </div>   



        </div>
      </div>
    </>
  )
}

export default App
