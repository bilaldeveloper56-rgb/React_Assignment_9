import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProfileHeader from './component/ProfileHeader'
import ProfileSidebar from './component/ProfileSidebar'
import RepositoryList from './component/RepositoryList'
import { repositories } from './constant/links'

function App() {
  const [count, setCount] = useState(0)

  return (
     <div className="bg-[#0d1117] flex flex-col  text-white">

      <div className="bg-[#161b22] px-6 py-3 flex justify-between items-center border-b border-gray-800">
        <h1 className="font-bold text-lg">GitHub Clone</h1>
        <input
          placeholder="Search..."
          className="bg-[#0d1117] border border-gray-700 px-3 py-1 rounded-md text-sm"
        />
      </div>
        <div className="flex gap-10 w-[100%] mt-6 px-10 py-5">
      <div className=" mx-auto p-6">
        <ProfileHeader />

          <ProfileSidebar />

        </div>
          <RepositoryList repos={repositories} />


      </div>
    </div>

  )
}

export default App
