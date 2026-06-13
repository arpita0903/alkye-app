"use client"

import Image from "next/image";
import { log } from "node:console";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Home() {
  const [appList,setAppList] = useState()
  const [clicked,setClicked] = useState(false)

  const handleClick = () =>{
    setClicked(true)
  }


  useEffect(()=>{
fetch("https://alkyetest-738240239910.us-central1.run.app/myapp/list/").then((response)=>response.json()).then((data)=>setAppList(data))

  },[])

  console.log("aaaaaaaaaaaaaaaaaaappList",appList);

  


  return (
    <>
      <div className="w-full flex justify-center">
          <p>Logo</p>
          <p>TEST</p>
        </div>
        <div className="w-full flex justify-center">

        <p className="text-2xl font-bold">

        alkye
        </p>
      </div>
      <div className="w-full flex justify-center">
        <p>
          The easiest test you will ever do
        </p>
      </div>

<div className="flex overflow-x-auto gap-4 scrollbar-hide">
  {clicked ? <div>
    {appList?.map((item) => (
      <>
      <div className="h-80 w-full" style={{backgroundImage: `url(${item?.image_url})`}}></div>
    <div className=" p-4 rounded-lg h-100 w-96">
        <p className="bg-black rounded-xl text-white w-32 text-center">
          {item.prompt}
        </p>
        {item.short_description}
      </div>
      </>
  ))}

  </div>:<>
  
  {appList?.map((item) => (
    <div className=" p-4 rounded-lg h-100 w-96"  style={{backgroundImage: `url(${item?.image_url})`}} onClick={handleClick}>
        <p className="bg-black rounded-xl text-white w-32 text-center">
          {item.prompt}
        </p>
        {item.short_description}
      </div>
  ))}
  </>}

  
  </div>

    </>
  );
}
