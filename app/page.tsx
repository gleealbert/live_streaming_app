'use client'

import { randomID } from "@/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Show, SignInButton, UserButton } from '@clerk/nextjs';


export default  function  Home() {
  const [roomID, setRoomID] = useState('');
  const router = useRouter();
  const handleClick= () =>{
    const id = roomID || randomID(5);
    const path = `/call/${id}`;
    router.push(path);
  }
  const handleGoLive = () => {
    const roomID = Math.floor(Math.random() * 10000).toString();
    router.push(`/live/${roomID}?role=Host`);
  };
  return (
    <div className="min-h-screen bg-gray-300 flex flex-col font-sans">
    
      {/* Navigation Bar */}
      <header className="w-full p-3 mb-5 flex justify-between items-center bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-cyan-600 tracking-tight">Glee Stream Cast</h1>
        <div>
          {/* Top right subtle login link for returning users */}
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="text-gray-500 hover:text-gray-900 font-medium transition">
                Log In
              </button>
            </SignInButton>
          </Show>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 mt-[-5vh]">
        <h2 className="text-xl md:text-xl font-extrabold text-gray-900 tracking-tight mb-6">
          Connect with your audience <br className="hidden md:block" />
          <span className="text-cyan-600">in real-time.</span>
        </h2>
        <p className="text-md text-gray-500 max-w-2xl mb-6">
          High-quality, secure live streaming directly from your browser. Create a room, share the link, and go live in seconds.
        </p>

        {/* Interactive Authentication / Action Card */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 w-full max-w-md">
          
          {/* State 1: User is NOT logged in */}
          <Show when="signed-out">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">Ready to start streaming?</h3>
              <p className="text-sm text-gray-500 pb-2">Join for free to host your first room.</p>
              <SignInButton mode="modal">
                <button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded-xl transition duration-200 shadow-md">
                  Create Account / Log In
                </button>
              </SignInButton>
            </div>
          </Show>

          {/* State 2: User IS logged in */}
          <Show when="signed-in">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-800">Welcome back!</h3>
              <p className="text-sm text-gray-500 pb-2">Your studio is ready.</p>
              <button
                onClick={handleGoLive}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold p-2 rounded-xl text-lg shadow-md transition duration-200 flex items-center justify-center gap-2 group"
              >
                Start a Live Stream
              </button>
            </div>
          </Show>

        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full p-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} StreamCast. All rights reserved.
      </footer>
    </div>
    // <div className="flex flex-1 items-center flex-col justify-center bg-zinc-50 font-sans dark:bg-black">
    //   <h1 className="">welcom to conference call and live streaming app</h1>
    //   <div className="flex justify-center items-center max-w-sm w-full flex-col gap-3">
    //     <input type="text" placeholder="enter room ID (optional)" className="border py-1 px-2 border-black rounded-sm mt-5 w-full" value={roomID} onChange={(e) =>setRoomID(e.target.value)} />
    //     <button className="bg-slate-900 w-full cursor-pointer text-white py-1 rounded-md" onClick={handleClick}>Join Room</button>
        
    //     {/* What the user sees if they are NOT logged in */}
    //   <Show when="signed-out">


    //       <p>Please log in to start streaming.</p>
    //       <SignInButton mode="modal">
    //         <button style={{ padding: '10px 20px', cursor: 'pointer' }}>
    //           Log In / Create Account
    //         </button>
    //       </SignInButton>
        
    //   </Show>

    //   {/* What the user sees if they ARE logged in */}
    //   <Show when="signed-in">

    
    //     <div style={{ marginBottom: '20px' }}>
    //       <UserButton /> {/* Shows their profile picture and a logout option */}
    //     </div>
        
      
    //     <button className="w-full bg-red-600 text-white py-1 rounded-md" onClick={handleGoLive} >

    //       Go Live
    //     </button>
    //   </Show>
    //   </div>
    // </div>
  );
}
