// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import AdminLogin from "./Pages/Login/AdminLogin";
// import AllProperties from "./Pages/AllProperties";
// import PendingProperties from "./Pages/PendingProperties";


// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/admin" element={<AdminLogin />} />
//           <Route path="/admin/all-properties" element={<AllProperties />} />
//           <Route path="/admin/pending-properties" element={<PendingProperties />} />
//         </Routes>
//       </BrowserRouter>
//     </>
//   )
// }

// export default App


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./Pages/Login/AdminLogin";
import AllProperties from "./Pages/AllProperties";
import PendingProperties from "./Pages/PendingProperties";
import Inquiries from "./Pages/Inquiries";
import AddProperty from "./Pages/AddProperty";
import ContactUs from "./Pages/ContactUs";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    const handleWheel = (e) => {
      if (document.activeElement.type === "number") {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/admin" />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/all-properties" element={<AllProperties />} />
          <Route path="/admin/pending-properties" element={<PendingProperties />} />
          <Route path="/admin/inquiry" element={<Inquiries />} />
          <Route path="/admin/contact-us" element={<ContactUs />} />

          {/* Add & Edit Properties */}
          <Route path="/admin/add-property/:propertyType" element={<AddProperty />} />
          <Route path="/admin/edit-property/:propertyType/:id" element={<AddProperty />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;