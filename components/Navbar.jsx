// import React, { useState, useContext } from 'react'
// import { NavLink } from 'react-router-dom'
// import { FiLogIn, FiLogOut, FiUserPlus, FiMenu, FiX } from "react-icons/fi";
// import { TiTick } from "react-icons/ti";
// // import { AuthContext } from '../context/AuthContext'; // Uncomment when AuthContext is available

// function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
  
//   // Uncomment when AuthContext is available
//   // const { user, logout } = useContext(AuthContext);
  
//   // For demo purposes, using a mock user state
//   const user = null; // Change to true to test logged-in state
//   const logout = () => console.log('Logout function called');

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   const navLinks = [
//     { name: 'All Tasks', path: '/tasks' },
//     { name: 'Daily', path: '/tasks/daily' },
//     { name: 'Important', path: '/tasks/important' },
//     { name: 'Future', path: '/tasks/future' }
//   ];

//   return (
//     <nav className="bg-white shadow-md border-b border-gray-200">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
          
//           {/* Branding Section */}
//           <div className="flex items-center">
//             <NavLink to="/tasks" className="flex items-center space-x-2">
//               <TiTick className="text-blue-600 text-2xl" />
//               <h1 className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
//                 NextTick
//               </h1>
//             </NavLink>
//           </div>

//           {/* Desktop Navigation Links */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.name}
//                 to={link.path}
//                 className={({ isActive }) =>
//                   `px-3 py-2 text-sm font-medium transition-colors duration-200 ${
//                     isActive
//                       ? 'text-blue-600 border-b-2 border-blue-600'
//                       : 'text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-300'
//                   }`
//                 }
//               >
//                 {link.name}
//               </NavLink>
//             ))}
//           </div>

//           {/* Desktop Auth Section */}
//           <div className="hidden md:flex items-center space-x-4">
//             {user ? (
//               <button
//                 onClick={logout}
//                 className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
//               >
//                 <FiLogOut className="text-lg" />
//                 <span>Logout</span>
//               </button>
//             ) : (
//               <>
//                 <NavLink
//                   to="/login"
//                   className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
//                 >
//                   <FiLogIn className="text-lg" />
//                   <span>Login</span>
//                 </NavLink>
//                 <NavLink
//                   to="/signup"
//                   className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
//                 >
//                   <FiUserPlus className="text-lg" />
//                   <span>Sign Up</span>
//                 </NavLink>
//               </>
//             )}
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <button
//               onClick={toggleMenu}
//               className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
//             >
//               {isMenuOpen ? (
//                 <FiX className="text-xl" />
//               ) : (
//                 <FiMenu className="text-xl" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-white border-t border-gray-200">
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {navLinks.map((link) => (
//                 <NavLink
//                   key={link.name}
//                   to={link.path}
//                   onClick={() => setIsMenuOpen(false)}
//                   className={({ isActive }) =>
//                     `block px-3 py-2 text-base font-medium rounded-md transition-colors ${
//                       isActive
//                         ? 'text-blue-600 bg-blue-50'
//                         : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
//                     }`
//                   }
//                 >
//                   {link.name}
//                 </NavLink>
//               ))}
              
//               {/* Mobile Auth Section */}
//               <div className="pt-4 border-t border-gray-200">
//                 {user ? (
//                   <button
//                     onClick={() => {
//                       logout();
//                       setIsMenuOpen(false);
//                     }}
//                     className="flex items-center space-x-2 w-full px-3 py-2 text-base font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
//                   >
//                     <FiLogOut className="text-lg" />
//                     <span>Logout</span>
//                   </button>
//                 ) : (
//                   <>
//                     <NavLink
//                       to="/login"
//                       onClick={() => setIsMenuOpen(false)}
//                       className="flex items-center space-x-2 w-full px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
//                     >
//                       <FiLogIn className="text-lg" />
//                       <span>Login</span>
//                     </NavLink>
//                     <NavLink
//                       to="/signup"
//                       onClick={() => setIsMenuOpen(false)}
//                       className="flex items-center space-x-2 w-full px-3 py-2 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors mt-2"
//                     >
//                       <FiUserPlus className="text-lg" />
//                       <span>Sign Up</span>
//                     </NavLink>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   )
// }

// export default Navbar