// import React from "react";
// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <div className="navbar bg-base-100 shadow-sm px-4">
//       {/* Left - Logo */}
//       <div className="flex-1">
//         <Link to="/" className="btn btn-ghost text-2xl font-bold">
//           ResumeX
//         </Link>
//       </div>

//       {/* Right - Menu */}
//       <div className="flex-none">
//         <ul className="menu menu-horizontal px-1 text-lg">
//           {/* Products Dropdown */}
//           <li>
//             <details>
//               <summary className="text-lg font-semibold">Products</summary>
//               <ul className="p-2 bg-base-100 rounded-t-none w-56 text-base">
//                 <li>
//                   <Link to="/upload">Resume Analyzer</Link>
//                 </li>
//                 <li>
//                   <Link to="/linkedin">LinkedIn Review</Link>
//                 </li>
//               </ul>
//             </details>
//           </li>

//           {/* Login Link */}
//           <li>
//             <Link to="/login" className="text-lg font-semibold">Login</Link>
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar bg-gradient-to-r from-[#231758] to-[#121b67] shadow-lg px-6 text-white">
      {/* Left - Logo */}
      <div className="flex-1">
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide hover:scale-105 transition-transform"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400">
            ResumeX
          </span>
        </Link>
      </div>

      {/* Right - Menu */}
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 space-x-4 text-base font-medium">
          {/* Products Dropdown */}
          <li className="relative group">
            <details className="dropdown dropdown-hover">
              <summary className="cursor-pointer transition-all duration-200 hover:text-pink-400">
                Products
              </summary>
              <ul className="p-2 bg-base-200 rounded-lg mt-2 shadow-lg w-52 text-gray-900">
                <li>
                  <Link to="/upload" className="hover:text-purple-600">
                    Resume Analyzer
                  </Link>
                </li>
                <li>
                  <Link to="/linkedin" className="hover:text-purple-600">
                    LinkedIn Review
                  </Link>
                </li>
              </ul>
            </details>
          </li>

          {/* Login Button */}
          <li>
            <Link
              to="/login"
              className="btn btn-sm bg-pink-600 hover:bg-pink-700 text-white shadow-md transition-all duration-300"
            >
              Login
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
