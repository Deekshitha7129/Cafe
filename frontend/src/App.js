// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import React from 'react';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// // Import components
// import Home from './components/Home';
// import AllItems from './components/AllItems';
// import Cart from './components/Cart';
// import OrderConfirmation from './components/OrderConfirmation.new';
// import Login from './auth/Login';
// import AdminDashboard from './components/AdminDashboard';
// import ProtectedRoute from './components/ProtectedRoute';
// import OrdersPage from './components/order/OrdersPage';

// function App() {
//   return (
//     <div className="App">
//       <BrowserRouter>
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/" element={<Home />} />
//           <Route path="/menu" element={<AllItems />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
//           <Route path="/login" element={<Login />} />
          
//           {/* Protected Admin Routes */}
//           <Route 
//             path="/admin/orders" 
//             element={
//               <ProtectedRoute>
//                 <OrdersPage />
//               </ProtectedRoute>
//             } 
//           />
//           <Route 
//             path="/admin/*" 
//             element={
//               <ProtectedRoute>
//                 <AdminDashboard />
//               </ProtectedRoute>
//             } 
//           >
//             <Route index element={<Navigate to="menu" replace />} />
//             <Route path="menu" element={null} />
//           </Route>
          
//           {/* Redirect any unknown routes to home */}
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//         <ToastContainer position="bottom-right" autoClose={3000} />
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import components
import Home from './components/Home';
import AllItems from './components/AllItems';
import Cart from './components/Cart';
import OrderConfirmation from './components/OrderConfirmation'; // Use .new if you have not renamed
import Login from './auth/Login';
import AdminDashboard from './components/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import OrdersPage from './components/order/OrdersPage';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<AllItems />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin/orders"
            element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          {/* Redirect any unknown routes to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer position="bottom-right" autoClose={3000} />
      </BrowserRouter>
    </div>
  );
}

export default App;
