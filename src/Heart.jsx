// import React from 'react'
// import { FaUser } from "react-icons/fa";


// const Heart = () => {
//   return (
// <>
//     <div className=" w-full min-h-screen bg-white flex flex-col">
//        <div className="text-center text-xs sm:text-sm md:text-base text-gray-600 py-2">
//           Home › Wishlist
//         </div>

//         {/* Page Title */}
//         <div className="w-full h-16 flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black">
//         Wishlist
//         </div>

// <div className="w-full h-16 py-24 flex items-center justify-between px-6">
//   <h1 className="text-xl sm:text-3xl md:text-xl font-semibold text-black">
//     My Wishlist
//   </h1>
//   <p className="text-gray-900 text-xl sm:text-2xl md:text-xl flex items-center gap-2">
//     <FaUser className="text-gray-900" />
//     Guest Shopper
//   </p>
// </div>

        
//     </div>

// </>
//   )
// }

// export default Heart

// import React, { useState } from "react";
// import { FaUser } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import Dialog from "@mui/material/Dialog";
// import DialogContent from "@mui/material/DialogContent";
// import DialogContentText from "@mui/material/DialogContentText";
// import DialogTitle from "@mui/material/DialogTitle";
// import TextField from "@mui/material/TextField";
// import Button from "@mui/material/Button";

// const Heart = () => {
//   const [open, setOpen] = useState(false);
//   const [email, setEmail] = useState("");
//   const navigate = useNavigate();

//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);

//   const handleSave = () => {
//     console.log("Email saved:", email);
//     handleClose();
//   };

//   return (
//     <>
//       <div className="w-full min-h-screen bg-white flex flex-col">
//         {/* Breadcrumb */}
//         <div className="text-center text-xs sm:text-sm md:text-base text-gray-600 py-2">
//           Home › Wishlist
//         </div>

//         {/* Page Title */}
//         <div className="w-full h-16 flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black">
//           Wishlist
//         </div>

//         {/* Header */}
//         <div className="w-full h-16 py-24 flex  items-center justify-between px-6">
//           <h1 className="text-xl sm:text-3xl md:text-xl font-semibold text-black">
//             My Wishlist
//           </h1>
//           <p
//             className="text-gray-900 text-xl sm:text-2xl md:text-xl flex items-center gap-2 cursor-pointer"
//             onClick={handleOpen}
//           >
//             <FaUser className="text-gray-900 " />
//             Guest Shopper
//           </p>
//         </div>
//       </div>

//       {/* Dialog */}
//       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//         <DialogTitle className="text-center font-semibold text-lg">
//           Save your list
//         </DialogTitle>
//         <DialogContent className="text-center">
//           <DialogContentText className="mb-6 text-gray-700">
//             You are currently shopping anonymously. Either log in or save your
//             wishlist items by entering your email address.
//           </DialogContentText>

//           {/* Email Input */}
//           <TextField
//             autoFocus
//             margin="dense"
//             label="Email Address"
//             type="email"
//             fullWidth
//             variant="standard"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           {/* Buttons - Centered */}
//           <div className="flex flex-col items-center mt-6 mb-4 gap-3">
//             <Button
//               variant="contained"
//               color="primary"
//               onClick={() => navigate("/login")}
//               sx={{ width: "60%" }}
//             >
//               Login
//             </Button>
//             <Button
//               variant="outlined"
//               color="primary"
//               onClick={handleSave}
//               sx={{ width: "60%" }}
//             >
//               Save
//             </Button>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// };

// export default Heart;
import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const Heart = () => {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleSave = () => {
    console.log("Email saved:", email);
    handleClose();
  };

  const handleClearList = () => {
    alert("Wishlist cleared!");
    setMenuOpen(false);
  };

  return (
    <>
      <div className="w-full min-h-screen bg-white flex flex-col">
        {/* Breadcrumb */}
        <div className="text-center text-xs sm:text-sm md:text-base text-gray-600 py-2">
          Home › Wishlist
        </div>

        {/* Page Title */}
        <div className="w-full h-16 flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black border-y border-gray-200">
          Wishlist
        </div>

        {/* Header Section */}
        <div className="w-full flex items-center justify-between px-6 py-6">
          <h1 className="text-xl sm:text-2xl md:text-2xl font-semibold text-black">
            My Wishlist
          </h1>

          {/* Right Side - User */}
          <p
            className="text-gray-900 text-lg sm:text-xl flex items-center gap-2 cursor-pointer"
            onClick={handleOpen}
          >
            <FaUser className="text-gray-900" />
            Guest Shopper
          </p>
        </div>

        {/* Border Line with Icons */}
        <div className="w-full flex items-center justify-end gap-6 px-6 py-4 border-y border-gray-300">
          <CiHeart className="text-3xl text-gray-700 cursor-pointer hover:text-red-600" />

          <div className="relative">
            <BsThreeDotsVertical
              className="text-2xl text-gray-700 cursor-pointer hover:text-black"
              onClick={() => setMenuOpen(!menuOpen)}
            />

            {/* Dropdown Below 3-dot */}
            {menuOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-300 rounded-md shadow-md p-3">
                <button
                  onClick={handleClearList}
                  className="w-full flex items-center gap-2 text-gray-800 hover:text-red-600"
                >
                  <MdDelete className="text-red-600 text-xl" />
                  Clear List
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle className="text-center font-semibold text-lg">
          Save your list
        </DialogTitle>
        <DialogContent className="text-center">
          <DialogContentText className="mb-6 text-gray-700">
            You are currently shopping anonymously. Either log in or save your
            wishlist items by entering your email address.
          </DialogContentText>

         

          <div className="flex flex-col items-center mt-6 mb-4 gap-3">
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate("/login")}
              sx={{ width: "60%" }}
            >
              Login
            </Button>
            <Button
              variant="outlined"
              color="primary"
              onClick={handleSave}
              sx={{ width: "60%" }}
            >
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Heart;
