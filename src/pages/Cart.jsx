function Cart({ cart, setCart }) {

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container mt-4">
      <h2>Cart</h2>

      {cart.length === 0 ? <p>No items</p> : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="border p-2 mb-2">
              <h6>{item.title}</h6>
              <p>${item.price}</p>
              <button
                className="btn btn-danger"
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <h4>Total: ${total.toFixed(2)}</h4>
        </>
      )}
    </div>
  );
}

export default Cart;