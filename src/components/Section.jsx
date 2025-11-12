

function Section() {

    const links = [
        {
            img: "https://www.apple.com/v/macos/continuity/i/images/overview/hero_macbook__ehrgm8alx0qe_large_2x.jpg",
            h1: "MacBook Pro 14",
            h2: "Superchrged by m5",

        }
    ]


    return (
        <div className="grid grid-rows-3 grid-cols-2 gap-5 mt-10">
            <div className="grid relative">
                <img className="h-96 w-full" src="https://www.apple.com/v/macos/continuity/i/images/overview/hero_macbook__ehrgm8alx0qe_large_2x.jpg"></img>

                <div className="absolute flex flex-col justify-center items-center text-center h-full w-full" >
                    <h1 className="text-white font-bold text-xl">MacBook Pro 14</h1>
                    <h2 className="text-white mt-2">Superchrged by m5</h2>

                    <div className="mt-5">
                        <a href="#" className="bg-blue-700 rounded-2xl p-2 px-2">Learn more</a>
                        <a href="#" className="rounded-2xl p-2 px-5 m-2 border border-gray-700 ml-3 text-white hover:bg-blue-700 transition">Buy</a>
                    </div>
                </div>
            </div>
            <div className="grid relative">
                <img className="h-96" src="https://imgs.search.brave.com/etlXOW_ZFsKbRKBqF4REgoNKs-aPXi_Yw3FsWJ1eBPw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YXBwbGUuY29tL3Yv/aXBhZC1wcm8vYXYv/aW1hZ2VzL292ZXJ2/aWV3L2hlcm8vaGVy/b19lbmRmcmFtZV9f/c2c1MHZ6ZGQ2c3Ft/X2xhcmdlLmpwZw"></img>
                <div className="absolute flex flex-col justify-center items-center text-center h-full w-full" >
                    <h1 className="text-white font-bold text-xl"> iPad Pro </h1>
                    <h2 className="text-white mt-2">Advance AI performance and game-changing capabilites</h2>

                    <div className="mt-2">
                        <button className="bg-blue-700 rounded-2xl p-2 px-2">Learn More</button>
                        <button className="rounded-2xl p-2 px-5 text-white m-2 border border-gray-700 ml-3 hover:bg-blue-700 transition">Buy</button>
                    </div>
                </div>
            </div>
            <div className=" grid relative">
                <img className="h-96" src="https://www.apple.com/in/apple-watch-series-11/images/overview/highlights/highlights_sleep_score__dl1y2j6kkouq_large_2x.jpg"></img>
                <div className="absolute flex flex-col justify-center items-center text-center h-full w-full" >
                    <h1 className="text-black font-bold text-xl">Watch Series 11</h1>
                    <h2 className="text-black mt-2">The ultimate watch for a healthy life</h2>

                    <div className="mt-2">
                        <button className="bg-blue-700 rounded-2xl p-2 px-2">Learn More</button>
                        <button className="rounded-2xl p-2 px-5 m-2 border border-gray-700 ml-3 hover:bg-blue-700 transition">Buy</button>
                    </div>
                </div>
            </div>
            <div className="grid relative">
                <img className="h-96 " src="https://www.apple.com/v/airpods-pro/q/images/overview/highlights/highlights_live_translation__ga7nep85dr6m_large_2x.jpg"></img>
                <div className="absolute flex flex-col justify-center items-center text-center h-full w-full" >
                    <h1 className="text-white font-bold text-xl">Airpods Pro 3 </h1>
                    <h2 className="text-white mt-2">The world's best in-ear Active noise Cancellation</h2>

                    <div className="mt-2">
                        <button className="bg-blue-700 rounded-2xl p-2 px-2">Learn More</button>
                        <button className="rounded-2xl p-2 px-5 m-2 border border-gray-700 ml-3 hover:bg-blue-700 transition">Buy</button>
                    </div>
                </div>
            </div>

            <div className="grid relative">
                <img className="h-96" src="https://imgs.search.brave.com/Hk7EQbEmGkp60pdXKwcLLaHwzUOsbzA3lr3DwngIKQQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMubWFjcnVtb3Jz/LmNvbS9hcnRpY2xl/LW5ldy8yMDI1LzAz/L0FwcGxlLU1hY0Jv/b2stQWlyLWhlcm8u/anBn"></img>
                <div className="absolute flex flex-col justify-center items-center text-center h-full w-full" >
                    <h1 className="text-black font-bold text-xl">MacBook Air </h1>
                    <h2 className="text-black mt-2">Sky blue colour .Sky high performance with M4</h2>
               

                <div className="mt-2">
                    <button className="bg-blue-700 rounded-2xl p-2 px-2">Learn More</button>
                    <button className="rounded-2xl p-2 px-5 m-2 border border-gray-700 ml-3 hover:bg-blue-700 transition">Buy</button>
                </div>
                 </div>

            </div>
            <div className="grid relative">
                <img className="h-96 " src="https://imgs.search.brave.com/qZFea1TgK8rlP53LXQ7L5DKKRVQS37jMqt1Tt4sMfJ4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YXBwbGUuY29tL3Yv/aXBob25lL2hvbWUv/Y2cvaW1hZ2VzL292/ZXJ2aWV3L2NvbnNp/ZGVyX21vZGFscy9l/bnZpcm9ubWVudC9t/b2RhbF90cmFkZV9p/bl9fNnJncWF1eGRp/aHVtX2xhcmdlLmpw/Zw"></img>
                <div className="absolute flex flex-col justify-center items-center text-center h-full w-full" >
                    <h1 className="text-black font-bold text-xl">Trade In</h1>
                    <h2 className="text-black mt-2">Upgrade and save It's that easy</h2>
               
                <div className="mt-2">
                    <button className="bg-blue-700 rounded-2xl p-2 px-2">Get  your estimate</button>
                </div>
                 </div>

            </div>

        </div>


    )

}

export default Section