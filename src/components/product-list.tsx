import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { axiosInstance } from "../api";
import { type TCartItem, type TProduct, type TSort } from "../type";

const ProductList = () => {
  const [item, setItem] = useState<TProduct[]>(() => {
    const saveData = localStorage.getItem("myProduct");
    return saveData ? JSON.parse(saveData) : [];
  });
  const [cart, setCart] = useState<TCartItem[]>(() => {
    const saveCart = localStorage.getItem("myCart");
    return saveCart ? JSON.parse(saveCart) : [];
  });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<TSort>("defaults");
  const [loading, setLoading] = useState(false);

  // Unique categories
  const categories = [
    "all",
    ...new Set(item?.map((product) => product.category)),
  ];
  useEffect(() => {
    localStorage.setItem("myProduct", JSON.stringify(item));
    localStorage.setItem("myCart", JSON.stringify(cart));
  }, [item, cart]);
  // Fetch products
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get("/products");
        setItem(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  // Search + Category + Sort
  const filterProducts = [...item]
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((product) =>
      category === "all" ? true : product.category === category,
    )
    .sort((a, b) => {
      if (sort === "ascending") return a.price - b.price;
      if (sort === "descending") return b.price - a.price;
      return 0;
    });

  // Add item
  const addItem = (id: number) => {
    const findItem = item.find((product) => product.id === id);

    if (!findItem) return;

    setCart((prev) => {
      const existingProduct = prev.find((product) => product.id === id);

      if (existingProduct) {
        return prev?.map((product) =>
          product.id === id
            ? { ...product, count: product.count + 1 }
            : product,
        );
      }

      return [...prev, { ...findItem, count: 1 }];
    });
  };

  // Increase item
  const increaseItem = (id: number) => {
    setCart((prev) =>
      prev?.map((product) =>
        product.id === id ? { ...product, count: product.count + 1 } : product,
      ),
    );
  };

  // Decrease item
  const decreaseItem = (id: number) => {
    setCart((prev) =>
      prev
        .map((product) =>
          product.id === id
            ? { ...product, count: product.count - 1 }
            : product,
        )
        .filter((product) => product.count > 0),
    );
  };

  // Remove item

  // Cart calculations
  const totalCartItemCount = cart.reduce((acc, curr) => acc + curr.count, 0);

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">My Shopping Store</h2>
        <Link to={"/cart"} className="btn btn-outline-dark mt-2">
          <button className="btn btn-dark">
            cart
            <span className="badge bg-danger ms-2">{totalCartItemCount}</span>
          </button>
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as TSort)}
          >
            <option value="defaults">Default Sorting</option>
            <option value="ascending">Price: Low to High</option>
            <option value="descending">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product List */}
      <h4 className="fw-semibold mb-3">Products</h4>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" />
          <p className="mt-2">Loading products...</p>
        </div>
      ) : filterProducts.length === 0 ? (
        <div className="alert alert-warning">No products found!</div>
      ) : (
        <div className="row g-4">
          {filterProducts.map((product) => {
            const cartItem = cart.find((c) => c.id === product.id);

            return (
              <div
                className="col-12 col-sm-6 col-lg-4 col-xl-3"
                key={product.id}
              >
                <div className="card h-100 shadow-sm">
                  <img
                    src={product.thumbnail}
                    className="card-img-top p-3"
                    alt={product.title}
                    style={{ height: "200px", objectFit: "contain" }}
                  />

                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{product.title}</h5>

                    <span className="badge bg-secondary align-self-start mb-3">
                      {product.category}
                    </span>

                    <h5 className="text-success fw-bold">₹{product.price}</h5>

                    {cartItem ? (
                      <div className="d-flex align-items-center justify-content-between mt-auto">
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => decreaseItem(product.id)}
                        >
                          -
                        </button>

                        <span className="fw-bold">{cartItem.count}</span>

                        <button
                          className="btn btn-outline-primary"
                          onClick={() => increaseItem(product.id)}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        className="btn btn-primary mt-auto"
                        onClick={() => addItem(product.id)}
                      >
                        Add to Cart
                      </button>
                    )}

                    <Link
                      to={`/product/${product.id}`}
                      className="btn btn-outline-dark mt-2"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductList;
