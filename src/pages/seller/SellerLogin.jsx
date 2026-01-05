// import React, { useState } from "react";
// import { useSeller } from "../../context/SellerContext";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link } from "react-router-dom";
// import { 
//   HiOutlineMail, 
//   HiOutlineLockClosed, 
//   HiOutlineUser, 
//   HiOutlinePhone,
//   HiOutlineBuildingStorefront,
//   HiOutlineArrowLeft
// } from "react-icons/hi2";
// import { BiErrorCircle, BiCheckCircle } from "react-icons/bi";

// function SellerLogin() {
//   const { registerSeller, loginSeller } = useSeller();
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({
//     shopName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     phone: "",
//   });
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//     setError("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");
//     setIsLoading(true);

//     try {
//       if (isLogin) {
//         if (!formData.email || !formData.password) {
//           setError("Email and password are required");
//           setIsLoading(false);
//           return;
//         }
//         const seller = loginSeller(formData.email, formData.password);
//         if (seller) {
//           setSuccess("Welcome back to your shop!");
//         } else {
//           setError("Invalid email or password. Please try again.");
//           setIsLoading(false);
//         }
//       } else {
//         if (!formData.shopName || !formData.email || !formData.password || !formData.phone) {
//           setError("Please fill in all required fields");
//           setIsLoading(false);
//           return;
//         }
//         if (formData.password !== formData.confirmPassword) {
//           setError("Passwords do not match");
//           setIsLoading(false);
//           return;
//         }
//         if (formData.password.length < 6) {
//           setError("Password must be at least 6 characters long");
//           setIsLoading(false);
//           return;
//         }

//         registerSeller(formData);
//         setSuccess("Your shop has been successfully registered!");
//       }
//     } catch (err) {
//       setError("An unexpected error occurred. Please try again.");
//       setIsLoading(false);
//     }
//   };

//   const inputClasses = "w-full pl-10 pr-4 py-2.5 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100 transition-all duration-300 bg-gray-50/50";
//   const labelClasses = "block text-sm font-medium text-gray-700 mb-1.5 ml-1";
//   const iconClasses = "absolute left-3.5 top-[38px] text-gray-400 text-lg transition-colors group-focus-within:text-amber-600";

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-amber-50 to-orange-100">
//       <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#92400e 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
//       <motion.div
//         initial={{ y: 20, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-white/20 relative z-10"
//       >
//         <div className="relative h-32 bg-amber-800 flex items-center justify-center overflow-hidden">
//           <div className="absolute inset-0 opacity-20">
//             <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
//           </div>
//           <motion.div 
//             initial={{ scale: 0.5, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             className="z-10 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20"
//           >
//             <HiOutlineBuildingStorefront className="text-white text-4xl" />
//           </motion.div>
//         </div>

//         <div className="p-8">
//           <div className="text-center mb-8">
//             <h2 className="text-3xl font-bold text-gray-900 mb-2 libertinus-mono-regular">
//               {isLogin ? "Seller Login" : "Become a Seller"}
//             </h2>
//             <p className="text-gray-500 text-sm">
//               {isLogin ? "Manage your NatureNest shop" : "Start your journey with us today"}
//             </p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5">
//             <AnimatePresence mode="wait">
//               {!isLogin && (
//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{ height: "auto", opacity: 1 }}
//                   exit={{ height: 0, opacity: 0 }}
//                   className="space-y-5 overflow-hidden"
//                 >
//                   <div className="group relative">
//                     <label className={labelClasses}>Shop Name</label>
//                     <HiOutlineBuildingStorefront className={iconClasses} />
//                     <input
//                       type="text"
//                       name="shopName"
//                       value={formData.shopName}
//                       onChange={handleChange}
//                       placeholder="e.g. Green Valley"
//                       className={inputClasses}
//                     />
//                   </div>

//                   <div className="group relative">
//                     <label className={labelClasses}>Phone Number</label>
//                     <HiOutlinePhone className={iconClasses} />
//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="+1 (555) 000-0000"
//                       className={inputClasses}
//                     />
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             <div className="group relative">
//               <label className={labelClasses}>Email Address</label>
//               <HiOutlineMail className={iconClasses} />
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="seller@naturenest.com"
//                 className={inputClasses}
//               />
//             </div>

//             <div className="group relative">
//               <label className={labelClasses}>Password</label>
//               <HiOutlineLockClosed className={iconClasses} />
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="••••••••"
//                 className={inputClasses}
//               />
//             </div>

//             <AnimatePresence>
//               {!isLogin && (
//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{ height: "auto", opacity: 1 }}
//                   exit={{ height: 0, opacity: 0 }}
//                   className="group relative overflow-hidden"
//                 >
//                   <label className={labelClasses}>Confirm Password</label>
//                   <HiOutlineLockClosed className={iconClasses} />
//                   <input
//                     type="password"
//                     name="confirmPassword"
//                     value={formData.confirmPassword}
//                     onChange={handleChange}
//                     placeholder="••••••••"
//                     className={inputClasses}
//                   />
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {error && (
//               <motion.div
//                 initial={{ opacity: 0, x: -10 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 className="flex items-center gap-2 bg-red-50 text-red-600 p-3 rounded-xl text-sm border border-red-100"
//               >
//                 <BiErrorCircle className="text-lg flex-shrink-0" />
//                 <p>{error}</p>
//               </motion.div>
//             )}

//             {success && (
//               <motion.div
//                 initial={{ opacity: 0, x: -10 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 className="flex items-center gap-2 bg-green-50 text-green-600 p-3 rounded-xl text-sm border border-green-100"
//               >
//                 <BiCheckCircle className="text-lg flex-shrink-0" />
//                 <p>{success}</p>
//               </motion.div>
//             )}

//             <button
//               type="submit"
//               disabled={isLoading}
//               className={`w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-amber-900/20 active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
//             >
//               {isLoading ? (
//                 <span className="flex items-center justify-center gap-2">
//                   <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Processing...
//                 </span>
//               ) : (
//                 isLogin ? "Sign In to Dashboard" : "Create Seller Account"
//               )}
//             </button>
//           </form>

//           <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col items-center gap-4">
//             <p className="text-gray-500 text-sm">
//               {isLogin ? "New to NatureNest?" : "Already have a shop?"}{" "}
//               <button
//                 type="button"
//                 onClick={() => {
//                   setIsLogin(!isLogin);
//                   setError("");
//                   setSuccess("");
//                   setFormData({
//                     shopName: "",
//                     email: "",
//                     password: "",
//                     confirmPassword: "",
//                     phone: "",
//                   });
//                 }}
//                 className="text-amber-800 hover:text-amber-900 font-bold transition-colors ml-1"
//               >
//                 {isLogin ? "Register now" : "Login here"}
//               </button>
//             </p>
            
//             <Link 
//               to="/" 
//               className="flex items-center gap-2 text-gray-400 hover:text-amber-800 text-sm transition-colors group"
//             >
//               <HiOutlineArrowLeft className="group-hover:-translate-x-1 transition-transform" />
//               Back to Home
//             </Link>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

// export default SellerLogin;
