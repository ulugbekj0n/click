import { useState, useEffect } from "react";


function CartItem({ item, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} width={50} />
      <div>
        <div>{item.title.length > 40 ? item.title.slice(0,40)+'...' : item.title}</div>
        <div>${item.price.toFixed(2)}</div>
      </div>
      <button onClick={onRemove}>Remove</button>
    </div>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  useEffect(() => {
    const savedCart = localStorage.getItem("mini-market-cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem("mini-market-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.title.slice(0,30)}... added to cart!`);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    if (window.confirm("Clear cart?")) setCart([]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <div style={{ flex: 1 }}>
        <h2>Products</h2>
        {products.map(p => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
            <img src={p.image} alt={p.title} width={80} />
            <div>{p.title.length > 50 ? p.title.slice(0,50)+'...' : p.title}</div>
            <div>${p.price.toFixed(2)}</div>
            <button onClick={() => addToCart(p)}>Add to cart</button>
          </div>
        ))}
      </div>

      <div style={{ width: "300px" }}>
        <h2>Cart</h2>
        {cart.length === 0 ? <p>Cart is empty</p> :
          <>
            {cart.map((item, i) => (
              <CartItem key={i} item={item} onRemove={() => removeFromCart(i)} />
            ))}
            <div>Total: ${total.toFixed(2)}</div>
            <button onClick={clearCart}>Clear Cart</button>
          </>
        }
      </div>
    </div>
  );
}

export default App;
