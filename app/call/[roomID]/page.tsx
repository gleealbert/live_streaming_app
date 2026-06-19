'use client'

import { useParams } from "next/navigation"
import { randomID } from "@/utils";
import { useEffect, useRef } from "react";
const callpage = ()=>{
    const {roomID} = useParams<{roomID: string}>();
    const element = useRef<HTMLDivElement>(null)
    const zegoCloud = async ()=>{
      // ... some other logic code
      const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");
      const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(
        Number(process.env.NEXT_PUBLIC_APP_ID), 
        process.env.NEXT_PUBLIC_SERVER_SECRETE_ID!, 
        roomID,  
        randomID(5),  
        "guest"
      );
      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zp.joinRoom({
        container: element.current,
        sharedLinks: [
                {
                  name: 'Personal link',
                  url:
                  window.location.protocol + '//' + 
                  window.location.host + window.location.pathname
                },
          ],
        scenario: {
                mode: ZegoUIKitPrebuilt.GroupCall, // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
          },
      });  
      // ... some other logic code
    }
    
    useEffect(()=>{
        zegoCloud()
    },[roomID])
    return<>
      <div className="absolute top-2 left-1 z-10">Room ID: {roomID}</div>
      <div className="h-screen" ref={element}></div>
    </>
}

export default callpage