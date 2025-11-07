import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AllItems.css";

// Category mapping for filtering
const CATEGORIES = [
  "All",
  "Hot Coffee",
  "Cold Coffee",
  "Specialty Drinks",
  "Pastries",
  "Food"
];

// Helper function to get category class
const getCategoryClass = (category) => {
  return category.toLowerCase().replace(/\s+/g, '-');
};

const AllItems = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('token') !== null);
  const [allItems, setAllItems] = useState([]);
  const [allOriginalItems, setAllOriginalItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem._id === item._id);
    
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem._id === item._id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
      toast.success(`Added another ${item.itemName} to cart!`);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
      toast.success(`${item.itemName} added to cart!`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAdmin(false);
    navigate('/');
    toast.success('Successfully logged out');
  };

  const handlePlaceOrder = () => {
    navigate('/ordercreate');
  };

  // Cart button component
  const CartButton = () => (
    <button 
      className="cart-button"
      onClick={() => navigate('/cart')}
    >
      <i className="fa fa-shopping-cart"></i> Cart 
      {cart.length > 0 && (
        <span className="cart-badge">{cart.length}</span>
      )}
    </button>
  );

  // Filter items by active category
  const getFilteredItems = () => {
    if (activeCategory === "All") return allItems;
    return allItems.filter(item => item.itemCategory === activeCategory);
  };

  // Group items by category
  const groupItemsByCategory = (items) => {
    const grouped = {};
    items.forEach(item => {
      if (!grouped[item.itemCategory]) {
        grouped[item.itemCategory] = [];
      }
      grouped[item.itemCategory].push(item);
    });
    return grouped;
  };

  useEffect(() => {
    const getAllItems = async () => {
      console.log('Fetching menu items...');
      try {
        const response = await axios.get("http://localhost:8000/api/items", {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true
        });
        
        console.log('API Response:', response.data);
        
        if (response.data && response.data.AllItems) {
          setAllItems(response.data.AllItems);
          setAllOriginalItems(response.data.AllItems);
          console.log('Successfully fetched', response.data.AllItems.length, 'items');
        } else {
          console.error('Unexpected response format:', response.data);
          toast.error('Failed to load menu items: Invalid response format');
        }
      } catch (error) {
        console.error('Error fetching menu items:', {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status,
        });
        
        let errorMessage = 'Failed to load menu items';
        if (error.response) {
          errorMessage += ` (${error.response.status})`;
          if (error.response.data?.message) {
            errorMessage += `: ${error.response.data.message}`;
          }
        } else if (error.request) {
          errorMessage += ': No response from server';
        } else {
          errorMessage += `: ${error.message}`;
        }
        
        toast.error(errorMessage);
      }
    };

    getAllItems();
  }, []);

  const handleDelete = async (id, imageName) => {
    try {
      const confirmed = window.confirm(
        "Are you sure you want to delete this item?"
      );

      if (confirmed) {
        await axios
          .delete(`http://localhost:8000/api/deleteItem/${id}`)
          .then((res) => {
            alert(res.data.message);
            console.log(res.data.message);
            window.location.reload();
          })
          .catch((err) => {
            console.log("☠️ :: Error on API URL : " + err.message);
          });

        // Now, delete the associated image
        await axios
          .delete(`http://localhost:8000/api/deleteImage/${imageName}`) // Assuming this is your endpoint for deleting images
          .then((res) => {
            console.log("✅ :: Image deleted successfully");
          })
          .catch((err) => {
            console.log("☠️ :: Image deleted failed!");
          });
      } else {
        toast.warning("Deletion cancelled!");
        console.log("Deletion cancelled!");
      }
    } catch (err) {
      console.log("☠️ :: handleDelete funnction failed! ERROR: " + err.message);
    }
  };

  //search functions begin
  const SearchFunction = async (searchTerm) => {
    // e.preventDefault();

    try {
      await axios
        .get("http://localhost:8000/api/searchItem", {
          params: {
            itemName: searchTerm,
          },
        })
        .then((res) => {
          if (res.data.searchedItem.length === 0) {
            setAllItems(res.data.searchedItem);
          } else {
            setAllItems(res.data.searchedItem);
            console.log(res.data.message);
          }
        })
        .catch((error) => {
          console.log(
            "☠️ :: Error on response from server! ERROR : ",
            error.message
          );
        });
    } catch (err) {
      console.log("☠️ :: Error on axios API Request! ERROR : ", err.message);
    }
  };

  const handleSearchChange = async (e) => {
    const searchTerm = e.target.value;
    setItemName(searchTerm);

    if (searchTerm === "") {
      // when placeholder empty fetch all data
      setAllItems(allOriginalItems); // Fetch all data when search term is empty
    } else {
      await SearchFunction(searchTerm);
    }
  };

  //generate Invoice
  const downloadInvoice = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        "http://localhost:8000/api/generate-invoice"
      );

      const { filepath } = response.data;
      const { filename } = response.data;

      // Create a new <a> element to simulate a download link
      const link = document.createElement("a");
      // Set the href attribute of the link to the filepath of the generated invoice
      link.href = filepath;
      // Set the "download" attribute to specify the default file name for the downloaded file
      link.setAttribute("download", filename);
      link.setAttribute("target", "_blank");
      // Append the link to the document body
      document.body.appendChild(link);

      // Simulate a click on the link to trigger the download
      link.click();

      // Remove the link from the document body after the download is complete
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading invoice:", error.message);
    }
  };

  return (
    <div className="allItemscontainer">
      <div className="controls-container">
        <h1>{isAdmin ? 'Admin Dashboard' : 'Our Menu'}</h1>
        
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search menu items..."
            value={itemName}
            onChange={handleSearchChange}
          />
        </div>

        <div className="action-buttons">
          {isAdmin ? (
            <>
              <Link to="/createform" className="btn btn-primary">
                <i className="fas fa-plus"></i> Add Item
              </Link>
              <button 
                className="btn btn-primary"
                onClick={downloadInvoice}
              >
                <i className="fas fa-file-invoice"></i> Invoice
              </button>
              <button 
                className="btn btn-danger"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </>
          ) : (
            <CartButton />
          )}
        </div>
      </div>

      {/* Category Filters */}
      <div className="category-filters">
        {CATEGORIES.map(category => (
          <button
            key={category}
            className={`category-filter ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <ToastContainer position="top-right" autoClose={3000} />

      {/* Items Grid */}
      {Object.entries(groupItemsByCategory(getFilteredItems())).map(([category, items]) => (
        <div key={category} className={`category-section ${getCategoryClass(category)}`}>
          <h2 className="category-header">{category}</h2>
          <div className="menu-grid">
            {items.map((item) => (
              <div key={item._id} className="menu-card">
                <img
                  src={`https://via.placeholder.com/300x200/8B4513/FFFFFF?text=${item.itemName.substring(0, 15)}`}
                  alt={item.itemName}
                  className="card-image"
                />
                <div className="card-content">
                  <div className="card-header">
                    <h3 className="item-name">{item.itemName}</h3>
                    <p className="item-description">{item.itemDescription}</p>
                    <span className="category-badge">{item.itemCategory}</span>
                  </div>
                  <div className="card-footer">
                    <p className="item-price">${item.itemPrice.toFixed(2)}</p>
                    {isAdmin ? (
                      <div className="action-buttons">
                        <Link 
                          to={`/updateform/${item._id}`}
                          className="btn btn-warning btn-sm"
                        >
                          <i className="fas fa-edit"></i> Edit
                        </Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(item._id)}
                        >
                          <i className="fas fa-trash"></i> Delete
                        </button>
                      </div>
                    ) : (
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleAddToCart(item)}
                      >
                        <i className="fas fa-plus"></i> Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllItems;
