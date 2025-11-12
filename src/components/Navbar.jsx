import {FaSearch,FaShoppingBag} from "react-icons/fa"
function Navbar(){

        const links=[
            {
                name:"Store",
                href:"#"
            },
                        {
                name:"Mac",
                href:"#"
            },
                        {
                name:"iPad",
                href:"#"
            },
                        {
                name:"iPhone",
                href:"#"
            },
                        {
                name:"Watch",
                href:"#"
            },
                        {
                name:"AirPods",
                href:"#"
            },
                        {
                name:"TV & Home",
                href:"#"
            },
                        {
                name:"Entertainment",
                href:"#"
            },
                      {
                name:"Accessories",
                href:"#"
            },
                      {
                name:"Support",
                href:"#"
            },
        ]
    return(
        <nav className="flex items-center justify-between m-0 font-light text-sm p-5 bg-black text-white sticky top-0 z-20 ">
            <img className="w-10" src="https://imgs.search.brave.com/BvIZF3cId3uCRdoOTTKZ4yu2rPVWb9UPewy2mIZR6iI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9hcHBs/ZS1sb2dvLXdoaXRl/LWNvbG9yLWJyYW5k/LWZyb250LXN0b3Jl/LWxhcy12ZWdhcy0x/MjA0NDYwMzAuanBn"  alt="Apple Logo"></img>
            <main className="">
                <ul className="flex space-x-16" >
                    {links.map((link)=>(
                        <li className="">
                            <a href={link.href} className=""></a>
                            {link.name}
                        </li>
                        
                    )
                    )}
                    <div className="flex space-x-8 items-center ">
                    <FaSearch></FaSearch>
                    <FaShoppingBag></FaShoppingBag>
                    </div>

                </ul>
            </main>
        </nav>
    )
}

export default Navbar