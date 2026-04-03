import React from 'react';
import Link from './Link';
const navItems = [
  {
    name: "Home",
    path: "/",
    id: 1
  },
  {
    name: "About",
    path: "/about",
    id: 2
  },
  {
    name: "Contact",
    path: "/contact",
    id: 3
  },
  {
    name: "User",
    path: "/user/1",
    id: 4
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
    id: 5
  }
];



const NavBar = () => {
    return (
        <div>
            <nav>

                <ul className='flex p-5'>
                    {
                        navItems.map(route=><Link  route={route}></Link>)
                    }
                </ul>
                {/* <ul className='flex p-5'>
                    {
                        navItems.map((route)=><li key={route.id} className='mr-10'><a href={route.path}></a>{route.name}</li>)
                    }
                </ul> */}


                {/* <ul className='flex p-5'>
                    <li className='mr-10'><a href="#"></a>Home</li>
                    <li className='mr-10'><a href="#"></a>About</li>
                    <li className='mr-10'><a href="#"></a>Blog</li>
                    <li className='mr-10'><a href="#"></a>Contact Us</li>
                </ul> */}
            </nav>
        </div>
    );
};

export default NavBar;