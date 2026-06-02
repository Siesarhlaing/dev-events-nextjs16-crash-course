// 'use client';
// import Image from "next/image";
// const ExploreBtn = () => {
//   return (
//     <button type="button" id="explore-btn" className="mt-7-mx-auto" onClick={() => console.log('Click')}>ExploreBtn
//         <a href="#events">
//             Explore Events
//             <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24}/>
//         </a>
//     </button>
//   )
// }

// export default ExploreBtn

'use client';
import Image from "next/image";

const ExploreBtn = () => {
  return (
    // အပြင်က div မှာ flex နဲ့ justify-center ခံပေးလိုက်တာပါ
    <div className="w-full flex justify-center mt-7">
      <a 
        href="#events" 
        id="explore-btn" 
        className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-md"
      >
        Explore Events
        <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24}/>
      </a>
    </div>
  )
}

export default ExploreBtn;