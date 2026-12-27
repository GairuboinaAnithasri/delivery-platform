import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import "./Checkout.css";

// DEMO DETAILS ONLY — replace with verified merchant details
const MERCHANT = {
  name: "Foodie Demo",
  phone: "Not configured",
  upiId: "foodie@example"
};

function Checkout({
  cart,
  subtotal,
  onBack,
  onComplete
}) {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const [paymentMethod, setPaymentMethod] =
    useState("COD");

  const [transactionId, setTransactionId] =
    useState("");

  const [confirmed, setConfirmed] = useState(false);

  const deliveryFee = 30;
  const total = subtotal + deliveryFee;

  const formatPrice = (value) =>
    Number(value).toFixed(2);

  // UPI payment link encoded inside QR
  const upiLink =
    `upi://pay?pa=${encodeURIComponent(MERCHANT.upiId)}` +
    `&pn=${encodeURIComponent(MERCHANT.name)}` +
    `&am=${total.toFixed(2)}` +
    `&cu=INR` +
    `&tn=${encodeURIComponent("Foodie Order")}`;

  const updateCustomer = (event) => {
    setCustomer({
      ...customer,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      alert("Enter a valid 10-digit mobile number.");
      return;
    }

    if (
      paymentMethod === "UPI" &&
      !transactionId.trim()
    ) {
      alert("Enter your UPI transaction reference.");
      return;
    }

    // Frontend demonstration only
    // No backend order or payment is created here.
    const order = {
      id: `DEMO-${Date.now()}`,
      customer,
      items: cart,
      subtotal,
      deliveryFee,
      total,
      paymentMethod,
      transactionId:
        paymentMethod === "UPI"
          ? transactionId
          : null,
      paymentStatus:
        paymentMethod === "UPI"
          ? "UNVERIFIED"
          : "PAY_ON_DELIVERY",
      orderStatus: "DEMO",
      createdAt: new Date().toISOString()
    };

    onComplete(order);
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <div className="success-icon">✓</div>

          <h1>Demo Order Submitted!</h1>

          <p>
            Your checkout form was submitted successfully.
          </p>

          <strong>
            {paymentMethod === "UPI"
              ? "Payment status: Unverified"
              : "Payment method: Cash on Delivery"}
          </strong>

          <p>
            This is a demo confirmation. No real order has
            been saved in MySQL.
          </p>

          <button
            className="checkout-primary"
            onClick={onBack}
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <div className="checkout-top">
        <button className="back-button" onClick={onBack}>
          ← Back to Menu
        </button>

        <h1>🍔 Foodie Checkout</h1>

        <p>Complete your order in a few steps.</p>
      </div>

      <div className="checkout-layout">

        {/* CUSTOMER AND PAYMENT */}
        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >
          <section className="checkout-card">
            <h2>1. Delivery Details</h2>

            <label>Full Name</label>
            <input
              name="name"
              placeholder="Enter your full name"
              value={customer.name}
              onChange={updateCustomer}
              required
            />

            <label>Mobile Number</label>
            <input
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
              value={customer.phone}
              onChange={updateCustomer}
              maxLength={10}
              required
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              placeholder="House number, street, area, city"
              value={customer.address}
              onChange={updateCustomer}
              rows={3}
              required
            />
          </section>

          <section className="checkout-card">
            <h2>2. Payment Method</h2>

            <div className="payment-options">

              <button
                type="button"
                className={
                  paymentMethod === "UPI"
                    ? "payment-option selected"
                    : "payment-option"
                }
                onClick={() => setPaymentMethod("UPI")}
              >
                <span>📱</span>
                <strong>UPI Payment</strong>
                <small>Scan QR Code</small>
              </button>

              <button
                type="button"
                className={
                  paymentMethod === "COD"
                    ? "payment-option selected"
                    : "payment-option"
                }
                onClick={() => setPaymentMethod("COD")}
              >
                <span>💵</span>
                <strong>Cash on Delivery</strong>
                <small>Pay when delivered</small>
              </button>

            </div>

            {/* SHOW QR ONLY WHEN UPI IS SELECTED */}
            {paymentMethod === "UPI" && (
              <div className="upi-section">

                <h3>Scan & Pay</h3>

                <div className="qr-container">
                  <QRCodeSVG
                    value={upiLink}
                    size={210}
                    level="M"
                    bgColor="#ffffff"
                    fgColor="#222222"
                  />
                </div>

                <div className="merchant-details">
                  <div>
                    <span>Receiver Name</span>
                    <strong>{MERCHANT.name}</strong>
                  </div>

                  <div>
                    <span>Receiver Phone</span>
                    <strong>{MERCHANT.phone}</strong>
                  </div>

                  <div>
                    <span>UPI ID</span>
                    <strong>{MERCHANT.upiId}</strong>
                  </div>

                  <div>
                    <span>Amount</span>
                    <strong className="upi-amount">
                      ₹{formatPrice(total)}
                    </strong>
                  </div>
                </div>

                <p className="demo-warning">
                  Demo QR only. Do not send real money to
                  placeholder payment details.
                </p>

                <label>UPI Transaction Reference</label>

                <input
                  placeholder="Enter transaction reference"
                  value={transactionId}
                  onChange={(event) =>
                    setTransactionId(event.target.value)
                  }
                  required
                />

                <small>
                  Entering a reference does not verify payment.
                </small>
              </div>
            )}

            {paymentMethod === "COD" && (
              <div className="cod-message">
                💵 Pay ₹{formatPrice(total)} when your
                food is delivered.
              </div>
            )}
          </section>

          <button
            className="checkout-primary"
            type="submit"
          >
            {paymentMethod === "UPI"
              ? "Submit Payment Reference"
              : "Confirm COD Demo Order"}
            {" "}→
          </button>
        </form>

        {/* BILLING SUMMARY */}
        <aside className="checkout-card order-summary">

          <h2>3. Order Summary</h2>

          <div className="summary-items">
            {cart.map((item) => (
              <div className="summary-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>
                  <strong>{item.name}</strong>
                  <small>
                    {item.quantity} × ₹
                    {formatPrice(item.price)}
                  </small>
                </div>

                <strong>
                  ₹{formatPrice(
                    item.quantity * Number(item.price)
                  )}
                </strong>
              </div>
            ))}
          </div>

          <div className="bill-row">
            <span>Subtotal</span>
            <strong>₹{formatPrice(subtotal)}</strong>
          </div>

          <div className="bill-row">
            <span>Delivery Charge</span>
            <strong>₹{formatPrice(deliveryFee)}</strong>
          </div>

          <div className="bill-row">
            <span>Discount</span>
            <strong>₹0.00</strong>
          </div>

          <div className="bill-total">
            <span>Total Amount</span>
            <strong>₹{formatPrice(total)}</strong>
          </div>

          <p className="summary-note">
            🔒 Demo checkout — no real payment processing.
          </p>

        </aside>
      </div>
    </div>
  );
}

export default Checkout;