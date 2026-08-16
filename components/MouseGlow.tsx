"use client";

import { useEffect } from "react";

export default function MouseGlow() {

    useEffect(()=>{

        const glow=document.getElementById("glow")!;

        window.addEventListener("mousemove",(e)=>{

            glow.style.left=e.clientX+"px";

            glow.style.top=e.clientY+"px";

        });

    },[])

    return(

<div

id="glow"

className="fixed w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none z-0"

></div>

)

}