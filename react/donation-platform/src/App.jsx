import { useState } from "react";
import "./App.css";

const roles = ["Donor", "Recipient", "Admin", "Logistics"];

function App() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [authMode, setAuthMode] = useState(null);

  // Login/Signup fields
  const [loginName, setLoginName] = useState("");
  const [loginRole, setLoginRole] = useState(roles[0]);
  const [loginPassword, setLoginPassword] = useState("");

  const [signName, setSignName] = useState("");
  const [signRole, setSignRole] = useState(roles[0]);
  const [signPassword, setSignPassword] = useState("");

  // Donor/Recipient forms
  const [donationItem, setDonationItem] = useState("");
  const [donationQty, setDonationQty] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");

  const [requestNeed, setRequestNeed] = useState("");
  const [requestAddress, setRequestAddress] = useState("");

  // --- Auth Handlers ---
  function handleSignup(e) {
    e.preventDefault();
    if (!signName) return alert("Please enter a name");

    if (users.find((u) => u.name === signName)) {
      alert("User name already exists");
      return;
    }

    if (signRole === "Admin" && !signPassword) {
      alert("Please enter a password for Admin");
      return;
    }

    const newUser = {
      name: signName,
      role: signRole,
      password: signRole === "Admin" ? signPassword : undefined,
    };

    setUsers([...users, newUser]);
    alert(`User ${signName} signed up as ${signRole}`);
    setSignName("");
    setSignRole(roles[0]);
    setSignPassword("");
    setAuthMode(null);
  }

  function handleLogin(e) {
    e.preventDefault();

    const foundUser = users.find(
      (u) => u.name === loginName && u.role === loginRole
    );

    if (!foundUser) {
      alert("User not found or wrong role");
      return;
    }

    if (loginRole === "Admin") {
      if (!loginPassword) {
        alert("Please enter the admin password");
        return;
      }
      if (foundUser.password !== loginPassword) {
        alert("Invalid admin password");
        return;
      }
    }

    setUser(foundUser);
    setLoginName("");
    setLoginRole(roles[0]);
    setLoginPassword("");
    setAuthMode(null);
  }

  function logout() {
    setUser(null);
    setAuthMode(null);
  }

  // --- Donor & Recipient Handlers ---
  function handleDonation(e) {
    e.preventDefault();
    if (!donationItem || !donationQty || !pickupAddress)
      return alert("Please fill all fields");

    const newDonation = {
      id: Date.now(),
      name: user.name,
      what: donationItem,
      qty: donationQty,
      address: pickupAddress,
      status: "Pending Pickup",
    };

    setDonations([...donations, newDonation]);
    setDonationItem("");
    setDonationQty("");
    setPickupAddress("");
    alert("Donation submitted!");
  }

  function handleRequest(e) {
    e.preventDefault();
    if (!requestNeed || !requestAddress)
      return alert("Please fill all fields");

    const newRequest = {
      id: Date.now(),
      name: user.name,
      what: requestNeed,
      address: requestAddress,
      status: "Pending Delivery",
    };

    setRequests([...requests, newRequest]);
    setRequestNeed("");
    setRequestAddress("");
    alert("Request submitted!");
  }

  // --- Admin & Logistics Handlers ---
  function updateStatus(type, id, newStatus) {
    if (type === "donation") {
      setDonations((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d))
      );
    } else {
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
    }
  }

  // --- Render ---
  return (
    <div className="container">
      {/* Navbar */}
      <header className="navbar">
        <div className="auth-right">
          {user ? (
            <>
              <span>
                Welcome, <b>{user.name}</b> ({user.role})
              </span>
              <button onClick={logout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="link-btn" onClick={() => setAuthMode("login")}>
                Login
              </button>
              <button
                className="link-btn"
                onClick={() => setAuthMode("signup")}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main Heading */}
      <h1 className="main-heading">Donating Essentials to People in Need</h1>

      <main className="main-section">
        {/* === LOGIN FORM === */}
        {!user && authMode === "login" && (
          <div className="centered-auth-container">
            <form onSubmit={handleLogin} className="auth-form">
              <h3>Login</h3>
              <input
                type="text"
                placeholder="Name"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                required
              />
              <select
                value={loginRole}
                onChange={(e) => setLoginRole(e.target.value)}
              >
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              {loginRole === "Admin" && (
                <input
                  type="password"
                  placeholder="Admin Password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />
              )}
              <button type="submit">Login</button>
              <p className="toggle-link" onClick={() => setAuthMode("signup")}>
                Don’t have an account? Sign Up
              </p>
              <p
                className="toggle-link"
                style={{ color: "red" }}
                onClick={() => setAuthMode(null)}
              >
                Cancel
              </p>
            </form>
          </div>
        )}

        {/* === SIGNUP FORM === */}
        {!user && authMode === "signup" && (
          <div className="centered-auth-container">
            <form onSubmit={handleSignup} className="auth-form">
              <h3>Sign Up</h3>
              <input
                type="text"
                placeholder="Name"
                value={signName}
                onChange={(e) => setSignName(e.target.value)}
                required
              />
              <select
                value={signRole}
                onChange={(e) => setSignRole(e.target.value)}
              >
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              {signRole === "Admin" && (
                <input
                  type="password"
                  placeholder="Admin Password"
                  value={signPassword}
                  onChange={(e) => setSignPassword(e.target.value)}
                  required
                />
              )}
              <button type="submit">Sign Up</button>
              <p className="toggle-link" onClick={() => setAuthMode("login")}>
                Already have an account? Login
              </p>
              <p
                className="toggle-link"
                style={{ color: "red" }}
                onClick={() => setAuthMode(null)}
              >
                Cancel
              </p>
            </form>
          </div>
        )}

        {/* === DASHBOARD === */}
        {user && (
          <>
            {/* Donor Panel */}
            {user.role === "Donor" && (
              <div className="panel">
                <h2>Donor Panel</h2>
                <form onSubmit={handleDonation}>
                  <input
                    type="text"
                    placeholder="What do you want to donate?"
                    value={donationItem}
                    onChange={(e) => setDonationItem(e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    placeholder="Quantity"
                    value={donationQty}
                    onChange={(e) => setDonationQty(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Pickup Address"
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    required
                  />
                  <button type="submit">Submit Donation</button>
                </form>

                <h3>Your Donations</h3>
                {donations
                  .filter((d) => d.name === user.name)
                  .map((d) => (
                    <p key={d.id}>
                      {d.what} ({d.qty}) — <i>{d.status}</i>
                    </p>
                  ))}
              </div>
            )}

            {/* Recipient Panel */}
            {user.role === "Recipient" && (
              <div className="panel">
                <h2>Recipient Panel</h2>
                <form onSubmit={handleRequest}>
                  <input
                    type="text"
                    placeholder="What do you need?"
                    value={requestNeed}
                    onChange={(e) => setRequestNeed(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Delivery Address"
                    value={requestAddress}
                    onChange={(e) => setRequestAddress(e.target.value)}
                    required
                  />
                  <button type="submit">Submit Request</button>
                </form>

                <h3>Your Requests</h3>
                {requests
                  .filter((r) => r.name === user.name)
                  .map((r) => (
                    <p key={r.id}>
                      {r.what} — <i>{r.status}</i>
                    </p>
                  ))}
              </div>
            )}

            {/* Admin Panel */}
            {user.role === "Admin" && (
              <div className="panel">
                <h2>Admin Dashboard</h2>
                <h3>Donations</h3>
                {donations.map((d) => (
                  <div key={d.id} className="admin-item">
                    <p>
                      {d.name}: {d.what} ({d.qty}) — {d.status}
                    </p>
                    {d.status === "Pending Pickup" && (
                      <button
                        onClick={() =>
                          updateStatus("donation", d.id, "Picked Up")
                        }
                      >
                        Mark Picked Up
                      </button>
                    )}
                  </div>
                ))}

                <h3>Requests</h3>
                {requests.map((r) => (
                  <div key={r.id} className="admin-item">
                    <p>
                      {r.name}: {r.what} — {r.status}
                    </p>
                    {r.status === "Pending Delivery" && (
                      <button
                        onClick={() =>
                          updateStatus("request", r.id, "Out for Delivery")
                        }
                      >
                        Assign Volunteer
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Logistics Panel (Updated: Volunteer Details Only) */}
            {user.role === "Logistics" && (
              <div className="panel">
                <h2>Logistics Tracking</h2>
                {requests.map((r) => (
                  <div key={r.id} className="logistics-item">
                    <p>
                      <b>{r.what}</b> for {r.name} — {r.status}
                    </p>
                    {r.status !== "Delivered" && (
                      <button
                        onClick={() =>
                          updateStatus("request", r.id, "Delivered")
                        }
                      >
                        Mark Delivered
                      </button>
                    )}
                    <p className="volunteer-details">
                      <b>Volunteer Assigned:</b> Ravi Kumar <br />
                      <b>Contact:</b> +91-9876543210
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {!user && !authMode && (
          <p style={{ textAlign: "center", marginTop: "2rem" }}>
            Please login or sign up to access the platform.
          </p>
        )}
      </main>
    </div>
  );
}

export default App;
