import { useEffect, useState } from "react";
import type { TCartItem } from "../type";

export const Cart = () => {
  const [cart, setCart] = useState<TCartItem[]>(() => {
    const saveCart = localStorage.getItem("myCart");
    return saveCart ? JSON.parse(saveCart) : [];
  });
  const removeItem = (id: number) => {
    setCart((prev) => prev.filter((product) => product.id !== id));
  };

  // Cart calculations
  const totalCartItemCount = cart.reduce((acc, curr) => acc + curr.count, 0);

  const totalPrice = cart.reduce(
    (acc, curr) => acc + curr.price * curr.count,
    0,
  );
  // Increase quantity
  const increaseItem = (id: number) => {
    setCart((prev) =>
      prev.map((product) =>
        product.id === id ? { ...product, count: product.count + 1 } : product,
      ),
    );
  };

  // Decrease quantity
  const decreaseItem = (id: number) => {
    setCart((prev) =>
      prev
        .map((product) =>
          product.id === id
            ? { ...product, count: product.count - 1 }
            : product,
        )
        .filter((p) => p.count > 0),
    );
  };
  useEffect(() => {
    localStorage.setItem("myCart", JSON.stringify(cart));
  }, [cart]);
  return (
    <>
      <hr className="my-5" />

      <h3 className="fw-bold mb-4">My Cart ({totalCartItemCount})</h3>

      {cart.length === 0 ? (
        <div className="alert alert-info">Your cart is empty!</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {cart.map((product) => (
                  <tr key={product.id}>
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        width="70"
                        height="70"
                        style={{ objectFit: "contain" }}
                      />

                      <span>{product.title}</span>
                    </div>

                    <td>₹{product.price}</td>

                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => decreaseItem(product.id)}
                        >
                          -
                        </button>

                        <span>{product.count}</span>

                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => increaseItem(product.id)}
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td>₹{(product.price * product.count).toFixed(2)}</td>

                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeItem(product.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-end">
            <h4 className="fw-bold">Total: ₹{totalPrice.toFixed(2)}</h4>
          </div>
        </>
      )}
    </>
  );
};

export default Cart;
