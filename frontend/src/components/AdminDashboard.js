// import React, { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import axios from 'axios';
// import './AdminDashboard.css';

// const AdminDashboard = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const activeTab = location.pathname.includes('orders') ? 'orders' : 'menu';
//   const [orders, setOrders] = useState([]);
//   const [menuItems, setMenuItems] = useState([]);
//   const [newItem, setNewItem] = useState({
//     itemName: '',
//     itemDescription: '',
//     itemCategory: '',
//     itemPrice: '',
//     itemImage: ''
//   });
//   const [editingId, setEditingId] = useState(null);

//   // Fetch all orders and menu items
//   useEffect(() => {
//     fetchOrders();
//     fetchMenuItems();
//   }, []);

//   const fetchOrders = async () => {
//     try {
//       const response = await axios.get('http://localhost:8000/order/');
//       const ordersData = Array.isArray(response.data) ? response.data : [];
//       const sortedOrders = ordersData.sort((a, b) => 
//         new Date(b.createdAt) - new Date(a.createdAt)
//       );
//       setOrders(sortedOrders);
//     } catch (error) {
//       console.error('Error fetching orders:', error);
//       toast.error('Failed to load orders: ' + (error.response?.data?.message || error.message));
//     }
//   };

//   const fetchMenuItems = async () => {
//     try {
//       const response = await axios.get('http://localhost:8000/item/');
//       setMenuItems(response.data);
//     } catch (error) {
//       console.error('Error fetching menu items:', error);
//       toast.error('Failed to load menu items');
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewItem(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleAddItem = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:8000/item/add', newItem);
//       toast.success('Item added successfully!');
//       setNewItem({
//         itemName: '',
//         itemDescription: '',
//         itemCategory: '',
//         itemPrice: '',
//         itemImage: ''
//       });
//       fetchMenuItems();
//     } catch (error) {
//       console.error('Error adding item:', error);
//       toast.error('Failed to add item');
//     }
//   };

//   const handleUpdateItem = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.put(`http://localhost:8000/item/update/${editingId}`, newItem);
//       toast.success('Item updated successfully!');
//       setEditingId(null);
//       setNewItem({
//         itemName: '',
//         itemDescription: '',
//         itemCategory: '',
//         itemPrice: '',
//         itemImage: ''
//       });
//       fetchMenuItems();
//     } catch (error) {
//       console.error('Error updating item:', error);
//       toast.error('Failed to update item');
//     }
//   };

//   const handleEdit = (item) => {
//     setEditingId(item._id);
//     setNewItem({
//       itemName: item.itemName,
//       itemDescription: item.itemDescription,
//       itemCategory: item.itemCategory,
//       itemPrice: item.itemPrice,
//       itemImage: item.itemImage
//     });
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this item?')) {
//       try {
//         await axios.delete(`http://localhost:8000/item/delete/${id}`);
//         toast.success('Item deleted successfully!');
//         fetchMenuItems();
//       } catch (error) {
//         console.error('Error deleting item:', error);
//         toast.error('Failed to delete item');
//       }
//     }
//   };

//   const downloadInvoice = (order) => {
//     try {
//       let invoiceContent = `INVOICE #${order._id.slice(-6).toUpperCase()}\n`;
//       invoiceContent += `Date: ${new Date(order.createdAt).toLocaleString()}\n\n`;
//       invoiceContent += 'ITEMS:\n';
//       order.items.forEach((item, index) => {
//         invoiceContent += `${index + 1}. ${item.quantity}x ${item.itemName} - $${(item.price * item.quantity).toFixed(2)}\n`;
//       });
//       invoiceContent += `\nTOTAL: $${order.totalPrice?.toFixed(2) || '0.00'}\n`;
      
//       const blob = new Blob([invoiceContent], { type: 'text/plain' });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement('a');
//       a.href = url;
//       a.download = `invoice-${order._id.slice(-6)}.txt`;
//       document.body.appendChild(a);
//       a.click();
//       document.body.removeChild(a);
//       URL.revokeObjectURL(url);
      
//       toast.success('Invoice downloaded successfully!');
//     } catch (error) {
//       console.error('Error generating invoice:', error);
//       toast.error('Failed to generate invoice');
//     }
//   };

//   const navigateToTab = (tab) => {
//     if (tab === 'orders') {
//       navigate('orders');
//     } else {
//       navigate('.');
//     }
//   };

//   const refreshOrders = () => {
//     fetchOrders();
//     toast.info('Refreshing orders...');
//   };

//   return (
//     <div className="admin-dashboard">
//       <div style={{ 
//         display: 'flex', 
//         justifyContent: 'space-between', 
//         alignItems: 'center', 
//         marginBottom: '20px' 
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
//           <h1>Admin Dashboard</h1>
//           <button 
//             onClick={() => navigate('/admin/orders')}
//             style={{
//               padding: '8px 16px',
//               backgroundColor: '#1e88e5',
//               color: 'white',
//               border: 'none',
//               borderRadius: '4px',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '5px',
//               fontSize: '14px',
//               fontWeight: '500'
//             }}
//           >
//             📋 View All Orders
//           </button>
//         </div>
//         <button 
//           onClick={() => {
//             localStorage.removeItem('token');
//             localStorage.removeItem('userEmail');
//             navigate('/login');
//           }}
//           style={{
//             padding: '8px 16px',
//             backgroundColor: '#dc3545',
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: 'pointer'
//           }}
//         >
//           Logout
//         </button>
//       </div>

//       {/* Tabs */}
//       <div style={{ 
//         display: 'flex', 
//         borderBottom: '2px solid #e0e0e0',
//         marginBottom: '20px'
//       }}>
//         <button 
//           onClick={() => navigateToTab('menu')}
//           style={{
//             padding: '12px 24px',
//             backgroundColor: activeTab === 'menu' ? '#5d4037' : 'transparent',
//             color: activeTab === 'menu' ? 'white' : '#333',
//             border: 'none',
//             borderBottom: activeTab === 'menu' ? '3px solid #3e2723' : 'none',
//             cursor: 'pointer',
//             fontSize: '1em',
//             fontWeight: activeTab === 'menu' ? '600' : '400',
//             transition: 'all 0.3s ease',
//             borderRadius: '4px 4px 0 0',
//             marginRight: '5px'
//           }}
//         >
//           🍽️ Menu Management
//         </button>
//         <button 
//           onClick={() => navigate('/admin/orders')}
//           style={{
//             padding: '10px 20px',
//             backgroundColor: activeTab === 'orders' ? '#5d4037' : '#f5f5f5',
//             color: activeTab === 'orders' ? 'white' : '#333',
//             border: 'none',
//             cursor: 'pointer',
//             fontSize: '16px',
//             fontWeight: 'bold',
//             borderRadius: '4px 4px 0 0',
//             textDecoration: 'none',
//             display: 'inline-flex',
//             alignItems: 'center',
//             gap: '5px'
//           }}
//         >
//           📋 View Orders
//         </button>
//       </div>

//       {/* Content */}
//       {activeTab === 'menu' ? (
//         <div className="menu-management">
//           <div className="add-item-form">
//             <h2>{editingId ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>
//             <form onSubmit={editingId ? handleUpdateItem : handleAddItem}>
//               <div className="form-group">
//                 <label>Name:</label>
//                 <input
//                   type="text"
//                   name="itemName"
//                   value={newItem.itemName}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Description:</label>
//                 <textarea
//                   name="itemDescription"
//                   value={newItem.itemDescription}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Category:</label>
//                 <input
//                   type="text"
//                   name="itemCategory"
//                   value={newItem.itemCategory}
//                   onChange={handleInputChange}
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Price:</label>
//                 <input
//                   type="number"
//                   name="itemPrice"
//                   value={newItem.itemPrice}
//                   onChange={handleInputChange}
//                   step="0.01"
//                   required
//                 />
//               </div>
//               <div className="form-group">
//                 <label>Image URL:</label>
//                 <input
//                   type="text"
//                   name="itemImage"
//                   value={newItem.itemImage}
//                   onChange={handleInputChange}
//                 />
//               </div>
//               <div className="form-actions" style={{ display: 'flex', gap: '10px' }}>
//                 <button type="submit" className="btn-primary">
//                   {editingId ? 'Update Item' : 'Add Item'}
//                 </button>
//                 <button 
//                   type="button" 
//                   onClick={() => navigate('/admin/orders')}
//                   style={{
//                     padding: '10px 20px',
//                     backgroundColor: '#1e88e5',
//                     color: 'white',
//                     border: 'none',
//                     borderRadius: '4px',
//                     cursor: 'pointer',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '5px'
//                   }}
//                 >
//                   📋 View All Orders
//                 </button>
//                 {editingId && (
//                   <button
//                     type="button"
//                     className="btn-secondary"
//                     onClick={() => {
//                       setEditingId(null);
//                       setNewItem({
//                         itemName: '',
//                         itemDescription: '',
//                         itemCategory: '',
//                         itemPrice: '',
//                         itemImage: ''
//                       });
//                     }}
//                   >
//                     Cancel
//                   </button>
//                 )}
//               </div>
//             </form>
//           </div>

//           <div className="menu-items-list">
//             <h2>Menu Items</h2>
//             <div className="items-grid">
//               {menuItems.map((item) => (
//                 <div key={item._id} className="menu-item">
//                   <div className="menu-item-image">
//                     {item.itemImage ? (
//                       <img src={item.itemImage} alt={item.itemName} />
//                     ) : (
//                       <div className="no-image">No Image</div>
//                     )}
//                   </div>
//                   <div className="menu-item-details">
//                     <h3>{item.itemName}</h3>
//                     <p>{item.itemDescription}</p>
//                     <div className="item-category">{item.itemCategory}</div>
//                     <div className="item-price">${parseFloat(item.itemPrice).toFixed(2)}</div>
//                     <div className="item-actions">
//                       <button
//                         className="btn-edit"
//                         onClick={() => handleEdit(item)}
//                       >
//                         Edit
//                       </button>
//                       <button
//                         className="btn-delete"
//                         onClick={() => handleDelete(item._id)}
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div className="orders-section">
//           <div style={{ 
//             display: 'flex', 
//             justifyContent: 'space-between', 
//             alignItems: 'center',
//             marginBottom: '20px'
//           }}>
//             <h2>Order History</h2>
//             <button 
//               onClick={refreshOrders}
//               style={{
//                 padding: '8px 16px',
//                 backgroundColor: '#1e88e5',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '4px',
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '5px'
//               }}
//             >
//               🔄 Refresh Orders
//             </button>
//           </div>

//           {orders.length === 0 ? (
//             <div style={{
//               textAlign: 'center',
//               padding: '40px 20px',
//               backgroundColor: '#f9f9f9',
//               borderRadius: '8px',
//               border: '1px dashed #ddd'
//             }}>
//               <p style={{ fontSize: '1.1em', color: '#666', marginBottom: '15px' }}>
//                 No orders found.
//               </p>
//               <button 
//                 onClick={fetchOrders}
//                 style={{
//                   padding: '8px 16px',
//                   backgroundColor: '#5d4037',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '4px',
//                   cursor: 'pointer',
//                   fontSize: '0.9em'
//                 }}
//               >
//                 Try Again
//               </button>
//             </div>
//           ) : (
//             <div style={{
//               display: 'grid',
//               gap: '15px',
//               gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
//             }}>
//               {orders.map(order => (
//                 <div key={order._id} style={{
//                   backgroundColor: 'white',
//                   borderRadius: '8px',
//                   boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
//                   overflow: 'hidden'
//                 }}>
//                   <div style={{
//                     padding: '15px',
//                     backgroundColor: '#f5f5f5',
//                     borderBottom: '1px solid #eee',
//                     display: 'flex',
//                     justifyContent: 'space-between',
//                     alignItems: 'center'
//                   }}>
//                     <span style={{ fontWeight: '600', color: '#333' }}>
//                       Order #{order._id.slice(-6).toUpperCase()}
//                     </span>
//                     <span style={{ fontSize: '0.9em', color: '#666' }}>
//                       {new Date(order.createdAt).toLocaleString()}
//                     </span>
//                   </div>
                  
//                   <div style={{ padding: '15px' }}>
//                     <div style={{ 
//                       marginBottom: '15px',
//                       maxHeight: '200px',
//                       overflowY: 'auto',
//                       paddingRight: '5px'
//                     }}>
//                       {order.items && order.items.map((item, index) => (
//                         <div key={index} style={{
//                           display: 'flex',
//                           justifyContent: 'space-between',
//                           padding: '8px 0',
//                           borderBottom: '1px solid #f0f0f0'
//                         }}>
//                           <span>
//                             <span style={{ fontWeight: '500' }}>{item.quantity}x</span> {item.itemName || 'Item'}
//                           </span>
//                           <span>${(item.price * item.quantity).toFixed(2)}</span>
//                         </div>
//                       ))}
//                     </div>
                    
//                     <div style={{
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItems: 'center',
//                       paddingTop: '10px',
//                       borderTop: '1px solid #eee',
//                       marginTop: '10px'
//                     }}>
//                       <span style={{ fontWeight: '600', fontSize: '1.1em' }}>
//                         Total: ${order.totalPrice?.toFixed(2) || '0.00'}
//                       </span>
//                       <button 
//                         onClick={() => downloadInvoice(order)}
//                         style={{
//                           padding: '6px 12px',
//                           backgroundColor: '#5d4037',
//                           color: 'white',
//                           border: 'none',
//                           borderRadius: '4px',
//                           cursor: 'pointer',
//                           fontSize: '0.9em',
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: '5px'
//                         }}
//                       >
//                         📄 Invoice
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;















import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import './AdminDashboard.css';

const initialItemState = {
  itemName: '',
  itemDescription: '',
  itemCategory: '',
  itemPrice: '',
  itemImage: ''
};

const buttonStyle = {
  padding: '8px 16px',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '5px'
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeTab = location.pathname.includes('orders') ? 'orders' : 'menu';

  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [newItem, setNewItem] = useState(initialItemState);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchOrders();
    fetchMenuItems();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:8000/order/');
      const sortedOrders = (Array.isArray(res.data) ? res.data : []).sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setOrders(sortedOrders);
    } catch (err) {
      toast.error('Failed to load orders: ' + (err.response?.data?.message || err.message));
    }
  };

  const fetchMenuItems = async () => {
    try {
      const res = await axios.get('http://localhost:8000/item/');
      setMenuItems(res.data);
    } catch {
      toast.error('Failed to load menu items');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setNewItem(initialItemState);
  };

  const handleInputChange = e => {
    const { name, value } = e.target;
    setNewItem(prev => ({ ...prev, [name]: value }));
  };

  const handleAddOrUpdate = async e => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8000/item/update/${editingId}`, newItem);
        toast.success('Item updated successfully!');
      } else {
        await axios.post('http://localhost:8000/item/add', newItem);
        toast.success('Item added successfully!');
      }
      resetForm();
      fetchMenuItems();
    } catch {
      toast.error(`Failed to ${editingId ? 'update' : 'add'} item`);
    }
  };

  const handleEdit = item => {
    setEditingId(item._id);
    setNewItem({
      itemName: item.itemName,
      itemDescription: item.itemDescription,
      itemCategory: item.itemCategory,
      itemPrice: item.itemPrice,
      itemImage: item.itemImage
    });
  };

  const handleDelete = async id => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await axios.delete(`http://localhost:8000/item/delete/${id}`);
      toast.success('Item deleted successfully!');
      fetchMenuItems();
    } catch {
      toast.error('Failed to delete item');
    }
  };

  const downloadInvoice = order => {
    try {
      let content = `INVOICE #${order._id.slice(-6).toUpperCase()}\nDate: ${new Date(order.createdAt).toLocaleString()}\n\nITEMS:\n`;
      order.items.forEach((item, i) => {
        content += `${i + 1}. ${item.quantity}x ${item.itemName} - $${(item.price * item.quantity).toFixed(2)}\n`;
      });
      content += `\nTOTAL: $${order.totalPrice?.toFixed(2) || '0.00'}\n`;

      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${order._id.slice(-6)}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success('Invoice downloaded successfully!');
    } catch {
      toast.error('Failed to generate invoice');
    }
  };

  const navigateToTab = tab => {
    navigate(tab === 'orders' ? '/admin/orders' : '/admin');
  };

  const refreshOrders = () => {
    fetchOrders();
    toast.info('Refreshing orders...');
  };

  return (
    <div className="admin-dashboard">
      <div style={{ textAlign: 'right', padding: '10px 20px' }}>
        <button
          onClick={() => navigate('/admin/orders')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          View Orders
        </button>
      </div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '20px',
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0 }}>Admin Dashboard</h1>
        <button
          onClick={() => navigate('/admin/orders')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#1e88e5',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '16px',
            fontWeight: '600',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1565c0'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1e88e5'}
        >
          📋 View All Orders
        </button>
      </div>
      <Header navigate={navigate} buttonStyle={buttonStyle} />
      <Tabs activeTab={activeTab} navigateToTab={navigateToTab} />
      {activeTab === 'menu' ? (
        <MenuManagement
          menuItems={menuItems}
          newItem={newItem}
          editingId={editingId}
          handleInputChange={handleInputChange}
          handleAddOrUpdate={handleAddOrUpdate}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          resetForm={resetForm}
        />
      ) : (
        <OrdersSection orders={orders} refreshOrders={refreshOrders} downloadInvoice={downloadInvoice} fetchOrders={fetchOrders} />
      )}
    </div>
  );
};

const Header = ({ navigate, buttonStyle }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <h1>Admin Dashboard</h1>
      <button
        onClick={() => navigate('/admin/orders')}
        style={{ ...buttonStyle, backgroundColor: '#1e88e5', color: 'white', fontSize: 14, fontWeight: 500 }}
      >
        📋 View All Orders
      </button>
    </div>
    <button
      onClick={() => {
        localStorage.removeItem('token');
        localStorage.removeItem('userEmail');
        navigate('/login');
      }}
      style={{ ...buttonStyle, backgroundColor: '#dc3545', color: 'white' }}
    >
      Logout
    </button>
  </div>
);

const Tabs = ({ activeTab, navigateToTab }) => (
  <div style={{ display: 'flex', borderBottom: '2px solid #e0e0e0', marginBottom: 20 }}>
    <button
      onClick={() => navigateToTab('menu')}
      style={{
        padding: '12px 24px',
        backgroundColor: activeTab === 'menu' ? '#5d4037' : 'transparent',
        color: activeTab === 'menu' ? 'white' : '#333',
        border: 'none',
        borderBottom: activeTab === 'menu' ? '3px solid #3e2723' : 'none',
        cursor: 'pointer',
        fontSize: '1em',
        fontWeight: activeTab === 'menu' ? '600' : '400',
        transition: 'all 0.3s ease',
        borderRadius: '4px 4px 0 0',
        marginRight: 5
      }}
    >
      🍽️ Menu Management
    </button>
    <button
      onClick={() => navigateToTab('orders')}
      style={{
        padding: '10px 20px',
        backgroundColor: activeTab === 'orders' ? '#5d4037' : '#f5f5f5',
        color: activeTab === 'orders' ? 'white' : '#333',
        border: 'none',
        cursor: 'pointer',
        fontSize: 16,
        fontWeight: 'bold',
        borderRadius: '4px 4px 0 0',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5
      }}
    >
      📋 View Orders
    </button>
  </div>
);

const MenuManagement = ({
  menuItems,
  newItem,
  editingId,
  handleInputChange,
  handleAddOrUpdate,
  handleEdit,
  handleDelete,
  resetForm
}) => (
  <div className="menu-management">
    <div className="add-item-form">
      <h2>{editingId ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>
      <form onSubmit={handleAddOrUpdate}>
        {['Name', 'Description', 'Category', 'Price', 'Image URL'].map((label, idx) => {
          const name = `item${label.replace(' ', '')}`;
          const inputProps = {
            name,
            value: newItem[name],
            onChange: handleInputChange,
            required: label !== 'Image URL',
          };
          if (label === 'Description') return (
            <div className="form-group" key={name}>
              <label>{label}:</label>
              <textarea {...inputProps} />
            </div>
          );
          if (label === 'Price') return (
            <div className="form-group" key={name}>
              <label>{label}:</label>
              <input type="number" step="0.01" {...inputProps} />
            </div>
          );
          return (
            <div className="form-group" key={name}>
              <label>{label}:</label>
              <input type="text" {...inputProps} />
            </div>
          );
        })}
        <div className="form-actions" style={{ display: 'flex', gap: 10 }}>
          <button type="submit" className="btn-primary">{editingId ? 'Update Item' : 'Add Item'}</button>
          <button type="button" className="btn-secondary" onClick={() => resetForm()}>Cancel</button>
        </div>
      </form>
    </div>

    <div className="menu-items-list">
      <h2>Menu Items</h2>
      <div className="items-grid">
        {menuItems.map(item => (
          <div key={item._id} className="menu-item">
            <div className="menu-item-image">
              {item.itemImage ? <img src={item.itemImage} alt={item.itemName} /> : <div className="no-image">No Image</div>}
            </div>
            <div className="menu-item-details">
              <h3>{item.itemName}</h3>
              <p>{item.itemDescription}</p>
              <div className="item-category">{item.itemCategory}</div>
              <div className="item-price">${parseFloat(item.itemPrice).toFixed(2)}</div>
              <div className="item-actions">
                <button className="btn-edit" onClick={() => handleEdit(item)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(item._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const OrdersSection = ({ orders, refreshOrders, downloadInvoice, fetchOrders }) => (
  <div className="orders-section">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
      <h2>Order History</h2>
      <button
        onClick={refreshOrders}
        style={{
          padding: '8px 16px',
          backgroundColor: '#1e88e5',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '5px'
        }}
      >
        🔄 Refresh Orders
      </button>
    </div>

    {orders.length === 0 ? (
      <div style={{
        textAlign: 'center',
        padding: '40px 20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        border: '1px dashed #ddd'
      }}>
        <p style={{ fontSize: '1.1em', color: '#666', marginBottom: '15px' }}>No orders found.</p>
        <button
          onClick={fetchOrders}
          style={{
            padding: '8px 16px',
            backgroundColor: '#5d4037',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.9em'
          }}
        >
          Try Again
        </button>
      </div>
    ) : (
      <div style={{ display: 'grid', gap: 15, gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {orders.map(order => (
          <div key={order._id} style={{ backgroundColor: 'white', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
            <div style={{
              padding: 15,
              backgroundColor: '#f5f5f5',
              borderBottom: '1px solid #eee',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontWeight: 600, color: '#333' }}>Order #{order._id.slice(-6).toUpperCase()}</span>
              <span style={{ fontSize: '0.9em', color: '#666' }}>{new Date(order.createdAt).toLocaleString()}</span>
            </div>

            <div style={{ padding: 15 }}>
              <div style={{ marginBottom: 15, maxHeight: 200, overflowY: 'auto', paddingRight: 5 }}>
                {order.items?.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                    <span><strong>{item.quantity}x</strong> {item.itemName || 'Item'}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid #eee', marginTop: 10 }}>
                <span style={{ fontWeight: 600, fontSize: '1.1em' }}>Total: ${order.totalPrice?.toFixed(2) || '0.00'}</span>
                <button
                  onClick={() => downloadInvoice(order)}
                  style={{ padding: '6px 12px', backgroundColor: '#5d4037', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: '0.9em', display: 'flex', alignItems: 'center', gap: 5 }}
                >
                  📄 Invoice
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default AdminDashboard;
