import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { axiosInstance } from "../api";
import type { TProduct } from "../type";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<TProduct | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await axiosInstance.get(`/products/${id}`);

        setProduct(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" />
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">Product not found!</div>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <button
        className="btn btn-outline-dark mb-4"
        onClick={() => navigate(-1)}
      >
        ← Go Back
      </button>

      <div className="row g-4 align-items-center">
        <div className="col-md-5">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        <div className="col-md-7">
          <span className="badge bg-secondary mb-3">{product.category}</span>

          <h2 className="fw-bold">{product.title}</h2>

          <h3 className="text-success fw-bold my-3">₹{product.price}</h3>

          <p className="text-muted">{product.description}</p>

          <button
            className="btn btn-primary px-4"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
