function Hero() {



    return (
        <>
            <div className="relative flex h-96 w-full items-center " >

                <img className="h-full w-full" src="https://www.apple.com/v/iphone-17-pro/c/images/overview/welcome/hero_endframe__xdzisdq1ppem_xlarge_2x.jpg"></img>

                <div className="absolute  text-white w-full h-full    flex flex-col  justify-center items-center text-center">
                    <h1 className="font-bold text-4xl">iPhone 17 Pro</h1>
                    <p className="font-bold">All out Pro</p>
                    <div>
                        <button className="bg-blue-700 rounded-2xl p-2 px-2">Learn More</button>
                        <button className="rounded-2xl p-2 px-5 m-2 border border-gray-700 ml-3 hover:bg-blue-700 transition">Buy</button>
                    </div>


                </div>


            </div>
            <div className="relative object-cover flex h-96px   w-full items-center " >

                <img className="h-96 w-full" src="https://www.apple.com/v/iphone-air/c/images/overview/design/hero_design__xv9gyjqhdiai_large_2x.jpg"></img>
                <div className="absolute bottom-20 text-black w-full h-full   flex flex-col  justify-center items-center text-center">
                    <h1 className="font-bold text-4xl">iPhone Air</h1>
                    <p className="font-bold text-xl flex-wrap w-72 mt-2">The thiness iPhone ever With the power of pro inside</p>
                    <div className="mt-2">
                        <button className="bg-blue-700 rounded-2xl p-2 px-2">Learn More</button>
                        <button className="rounded-2xl p-2 px-5 m-2 border border-gray-700 ml-3 hover:bg-blue-700 transition">Buy</button>
                    </div>


                </div>

            </div>
            <div className="relative flex h-96 w-full items-center " >

                <img className="h-full w-full" src="https://imgs.search.brave.com/qC34piw92xKzEGU6DzEcgaIywZl_ZxsybaYpihKiN_4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YXBwbGUuY29tL25l/d3Nyb29tL2ltYWdl/cy8yMDI1LzEwL2Fw/cGxlLXVudmVpbHMt/bmV3LTE0LWluY2gt/bWFjYm9vay1wcm8t/cG93ZXJlZC1ieS10/aGUtbTUtY2hpcC9h/cnRpY2xlL0FwcGxl/LU1hY0Jvb2stUHJv/LTE0LWluLWhlcm8t/MjUxMDE1X2JpZy5q/cGcubGFyZ2UuanBn"></img>
                <div className="absolute  text-white w-full h-full    flex flex-col  justify-center items-center text-center">
                    <h1 className="font-bold text-4xl">MacBook Pro 14"</h1>
                    <p className="font-bold">Supercharged by M5</p>
                    <div>
                        <button className="bg-blue-700 rounded-2xl p-2 px-2">Learn More</button>
                        <button className="rounded-2xl p-2 px-5 m-2 border border-gray-700 ml-3 hover:bg-blue-700 transition">Buy</button>
                    </div>


                </div>

            </div>
        </>
    )
}


export default Hero