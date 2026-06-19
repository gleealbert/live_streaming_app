// app/live/[roomID]/page.jsx
"use client"; // Required because ZEGOCLOUD relies on browser APIs
import { useEffect, useRef, use } from 'react';
// import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useParams, useSearchParams } from 'next/navigation';
import { randomID } from "@/utils";

export default function LivePage() {
  const {roomID} = useParams<{roomID: string}>(); 
  const searchParams = useSearchParams();
  const roleStr = searchParams.get('role') || 'Audience'; // Defaults to Audience
  const containerRef = useRef(null);

  useEffect(() => {
    const initLiveStream = async () => {
     
      // 2. Generate a token for the stream
      const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");
      const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(
        Number(process.env.NEXT_PUBLIC_APP_LIVE_STREAM_ID), 
        process.env.NEXT_PUBLIC_SERVER_SECRETE_LIVE_STREAM!, 
        roomID,  
        randomID(5),  
        "host"
      );

      // 3. Create the Zego instance
      const zp = ZegoUIKitPrebuilt.create(kitToken);
      
      // 4. Assign the correct role based on the URL parameter
      const role = roleStr === 'Host' 
        ? ZegoUIKitPrebuilt.Host 
        : roleStr === 'Cohost' 
          ? ZegoUIKitPrebuilt.Cohost 
          : ZegoUIKitPrebuilt.Audience;

      // 5. Join the room and mount the UI
      zp.joinRoom({
        container: containerRef.current,
        scenario: {
          mode: ZegoUIKitPrebuilt.LiveStreaming,
          config: { role },
        },
        sharedLinks: [
          {
            name: 'Join as Audience',
            url: `${window.location.origin}/live/${roomID}?role=Audience`,
          },
        ],
      });
    };

    // Ensure the container is ready in the DOM before initializing
    if (containerRef.current) {
      initLiveStream();
    }
  }, [roomID, roleStr]);

  return (
    <div 
      className="myCallContainer" 
      ref={containerRef} 
      style={{ width: '100vw', height: '100vh' }}
    />
  );
}

// "use client";
// import { randomID } from "@/utils";
// import { useRef } from "react";

// // ... some other logic code
// const livePage = async ()=>{

//   const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");
//   const element = useRef<HTMLDivElement>(null);
//   const roomID = getUrlParams().get('roomID') || randomID(5);
//   let role_str = getUrlParams(window.location.href).get('role') || 'Host';
//   const role =
//       role_str === 'Host'
//         ? ZegoUIKitPrebuilt.Host
//         : role_str === 'Cohost'
//         ? ZegoUIKitPrebuilt.Cohost
//         : ZegoUIKitPrebuilt.Audience;
  
//   let sharedLinks = [];
//   if (role === ZegoUIKitPrebuilt.Host || role === ZegoUIKitPrebuilt.Cohost) {
//       sharedLinks.push({
//         name: 'Join as co-host',
//         url:
//           window.location.protocol + '//' + 
//           window.location.host + window.location.pathname +
//           '?roomID=' +
//           roomID +
//           '&role=Cohost',
//       });
//   }
//   sharedLinks.push({
//       name: 'Join as audience',
//       url:
//        window.location.protocol + '//' + 
//        window.location.host + window.location.pathname +
//         '?roomID=' +
//         roomID +
//         '&role=Audience',
//   });
//   // generate Kit Token
//   // const appID = ;
//   // const serverSecret = "";
//   const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(
//       Number(process.env.NEXT_PUBLIC_APP_LIVE_STREAM_ID), 
//       process.env.NEXT_PUBLIC_SERVER_SECRETE_LIVE_STREAM!, 
//       roomID,  
//       randomID(5),  
//       "host"
//   );
  
//   // Create instance object from Kit Token.
//   const zp = ZegoUIKitPrebuilt.create(kitToken);
//   // start the call
//   zp.joinRoom({
//      container: element.current,
//      scenario: {
//             mode: ZegoUIKitPrebuilt.LiveStreaming,
//             config: {
//               role,
//             },
//       },
//      sharedLinks,
//   }); 
//   return (
//       <div 
//         className="myCallContainer" 
//         ref={containerRef} 
//         style={{ width: '100vw', height: '100vh' }}
//       />
//     );
// }
// // ... some other logic code