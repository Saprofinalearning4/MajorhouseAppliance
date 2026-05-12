import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Mycarousel from './Mycarousel';


const Getproduct = () => {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");

  const img_url = "https://moseshyrax.alwaysdata.net/static/images/";
  const navigate = useNavigate();

  // FETCH PRODUCTS
  const getProducts = async () => {
    setLoading("Please wait as we retrieve our products...");

    try {
      const response = await axios.get(
        "https://moseshyrax.alwaysdata.net/api/get_product_details"
      );

      setProducts(response.data);
      setFilteredProducts(response.data);
      setLoading("");

    } catch (error) {
      setError("Failed to load products");
      setLoading("");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // CATEGORY FILTER
  const filterByCategory = (cat) => {
    setCategory(cat);

    let data = [...products];

    if (cat !== "all") {
      data = data.filter((product) =>
        product.product_name.toLowerCase().includes(cat.toLowerCase())
      );
    }

    setFilteredProducts(data);
  };

  // SEARCH
  const filterProducts = (value) => {
    setSearchTerm(value);

    let data = [...products];

    if (category !== "all") {
      data = data.filter((product) =>
        product.product_name.toLowerCase().includes(category.toLowerCase())
      );
    }

    data = data.filter((product) =>
      product.product_name.toLowerCase().includes(value.toLowerCase()) ||
      product.product_description.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredProducts(data);
  };

  const handleInputChange = (e) => {
    filterProducts(e.target.value);
  };

  const handleSearch = () => {
    filterProducts(searchTerm);
  };

  // ADD TO CART
  const addToCart = (product) => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(
      (item) => item.product_id === product.product_id
    );

    if (existing) {
      cart = cart.map(item =>
        item.product_id === product.product_id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.product_name} added to cart 🛒`);
  };

  return (

    <div className='container py-4'>

      <h2 className='text-center mb-4 fw-bold text-light'>
        Available House Appliance
      </h2>

      <Mycarousel />

      {/* LOADING */}
      {loading && (
        <div className="text-center text-warning fw-bold my-3">
          {loading}
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="alert alert-danger text-center">
          {error}
        </div>
      )}

      {/* CATEGORY */}
      <div className="text-center my-4">

        {["all", "fridge", "microwave", "tv", "blender", "cooker"].map((cat) => (

          <button
            key={cat}
            onClick={() => filterByCategory(cat)}
            className="btn btn-outline-light m-1 bg-dark text-light py-2 fw-bold rounded-pill "
          >
            {cat.toUpperCase()}
          </button>

        ))}

      </div>

      {/* SEARCH */}
      <div className='row mb-4'>

        <div className='col-md-8 mx-auto'>

          <div className='input-group shadow rounded-pill overflow-hidden'>

            <input
              type='text'
              className='form-control border-0 py-3'
              placeholder='Search appliances...'
              value={searchTerm}
              onChange={handleInputChange}
            />

            <button
              className='btn btn-dark px-4'
              onClick={handleSearch}
            >
              Search
            </button>

          </div>

        </div>

      </div>

      {/* PRODUCTS */}
      <div className='row'>

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <div className='col-md-3 mb-4' key={product.product_id}>

              <div className='card shadow border-0 h-100 rounded-4'>

                <img
                  src={img_url + product.product_photo}
                  alt={product.product_name}
                  className='card-img-top p-3'
                  style={{ height: "250px", objectFit: "contain" }}
                />

                <div className='card-body text-center'>

                  <h5 className='fw-bold text-dark'>
                    {product.product_name}
                  </h5>

                  <p className='text-dark small'>
                    {product.product_description}
                  </p>

                  <h5 className='text-success fw-bold'>
                    Ksh {product.product_cost}
                  </h5>

                  {/* BUTTONS IN ONE LINE */}
                  <div className="d-flex gap-2 justify-content-center mt-3">

                    <button
                      className='btn btn-danger flex-fill py-2 fw-bold rounded-pill'
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>

                    <button
                      className='btn btn-dark flex-fill py-2 fw-bold rounded-pill'
                      onClick={() =>
                        navigate("/makepayment", { state: { product } })
                      }
                    >
                      Purchase
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className='text-center text-danger fw-bold fs-4'>
            No products found
          </div>

        )}

      </div>

    </div>
  );
};

export default Getproduct;