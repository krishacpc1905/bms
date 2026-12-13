import { useEffect, useState } from "react";
import { FaCheck, FaEdit, FaPlus, FaChair } from "react-icons/fa";
import { initialProfile, ordersData } from "../utils/constants";
import "./css/profile.css";

const PROFILE_STORAGE_KEY = "bms-profile";

const loadProfile = () => {
  try {
    const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!savedProfile) return { ...initialProfile };

    return { ...initialProfile, ...JSON.parse(savedProfile) };
  } catch (error) {
    console.error("Unable to load saved profile.", error);
    return { ...initialProfile };
  }
};

const Profile = () => {
  const [profile, setProfile] = useState(loadProfile);
  const [activeTab, setActiveTab] = useState("profile");
  const [editingContact, setEditingContact] = useState({
    email: false,
    mobile: false,
  });
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.error("Unable to save profile.", error);
    }
  }, [profile]);

  const updateProfile = (event) => {
    const { name, value } = event.target;
    setProfile((currentProfile) => ({ ...currentProfile, [name]: value }));
  };

  const toggleContactEdit = (field) => {
    setEditingContact((current) => ({ ...current, [field]: !current[field] }));
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  return (
    <main className="profile-page">
      <nav className="profile-page__tabs" aria-label="Profile sections">
        <button
          className={activeTab === "profile" ? "is-active" : ""}
          type="button"
          onClick={() => setActiveTab("profile")}
          aria-current={activeTab === "profile" ? "page" : undefined}
        >
          Profile
        </button>
        <button
          className={activeTab === "orders" ? "is-active" : ""}
          type="button"
          onClick={() => setActiveTab("orders")}
          aria-current={activeTab === "orders" ? "page" : undefined}
        >
          Your Orders
        </button>
      </nav>

      <div className="profile-page__content">
        {activeTab === "profile" ? (
          <>
            <section className="profile-card" aria-labelledby="profile-title">
              <div className="profile-card__banner">
                <label className="profile-card__avatar" htmlFor="profile-avatar">
                  {avatar ? (
                    <img src={avatar} alt="Your profile" />
                  ) : (
                    <FaPlus aria-hidden="true" />
                  )}
                  <span className="profile-card__avatar-hint">Add photo</span>
                </label>
                <input
                  className="profile-card__file-input"
                  id="profile-avatar"
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  aria-label="Upload a profile photo"
                />
                <h1 id="profile-title">
                  Hi, {profile.firstName || "there"}
                </h1>
              </div>

              <div className="profile-card__account">
                <h2>Account Details</h2>
                <div className="profile-card__account-row">
                  <span className="profile-card__account-label">Email Address</span>
                  {editingContact.email ? (
                    <input
                      className="profile-card__contact-input"
                      type="email"
                      name="email"
                      value={profile.email}
                      placeholder="Enter your email"
                      onChange={updateProfile}
                      autoComplete="email"
                    />
                  ) : (
                    <span className="profile-card__contact-value">
                      {profile.email || "Add email address"}
                    </span>
                  )}
                  {profile.email && !editingContact.email && (
                    <span className="profile-card__verified">
                      <FaCheck aria-hidden="true" /> Added
                    </span>
                  )}
                  <button
                    className="profile-card__edit"
                    type="button"
                    onClick={() => toggleContactEdit("email")}
                    aria-label={`${editingContact.email ? "Save" : "Edit"} email address`}
                  >
                    {editingContact.email ? <FaCheck /> : <FaEdit />}
                  </button>
                </div>

                <div className="profile-card__account-row">
                  <span className="profile-card__account-label">Mobile Number</span>
                  {editingContact.mobile ? (
                    <input
                      className="profile-card__contact-input"
                      type="tel"
                      name="mobile"
                      value={profile.mobile}
                      placeholder="Enter your mobile number"
                      onChange={updateProfile}
                      autoComplete="tel"
                    />
                  ) : (
                    <span className="profile-card__contact-value">
                      {profile.mobile || "Add mobile number"}
                    </span>
                  )}
                  {profile.mobile && !editingContact.mobile && (
                    <span className="profile-card__verified">
                      <FaCheck aria-hidden="true" /> Added
                    </span>
                  )}
                  <button
                    className="profile-card__edit"
                    type="button"
                    onClick={() => toggleContactEdit("mobile")}
                    aria-label={`${editingContact.mobile ? "Save" : "Edit"} mobile number`}
                  >
                    {editingContact.mobile ? <FaCheck /> : <FaEdit />}
                  </button>
                </div>
              </div>
            </section>

            <form
              className="profile-card profile-card__personal"
              onSubmit={(event) => event.preventDefault()}
            >
              <h2>Personal Details</h2>

              <div className="profile-card__form-grid">
                <label className="profile-card__field">
                  <span>First Name</span>
                  <input
                    type="text"
                    name="firstName"
                    value={profile.firstName}
                    onChange={updateProfile}
                    autoComplete="given-name"
                  />
                </label>

                <label className="profile-card__field">
                  <span>Last Name</span>
                  <input
                    type="text"
                    name="lastName"
                    value={profile.lastName}
                    onChange={updateProfile}
                    autoComplete="family-name"
                  />
                </label>

                <label className="profile-card__field">
                  <span>Birthday <small>(Optional)</small></span>
                  <input
                    type="date"
                    name="birthday"
                    value={profile.birthday}
                    onChange={updateProfile}
                    autoComplete="bday"
                  />
                </label>

                <fieldset className="profile-card__choice-field">
                  <legend>Identity <small>(Optional)</small></legend>
                  <div className="profile-card__choices">
                    {["Woman", "Man", "Non-binary", "Prefer not to say"].map(
                      (identity) => (
                        <button
                          className={profile.identity === identity ? "is-selected" : ""}
                          key={identity}
                          type="button"
                          aria-pressed={profile.identity === identity}
                          onClick={() =>
                            setProfile((current) => ({
                              ...current,
                              identity:
                                current.identity === identity ? "" : identity,
                            }))
                          }
                        >
                          {identity}
                        </button>
                      ),
                    )}
                  </div>
                </fieldset>

                <fieldset className="profile-card__choice-field">
                  <legend>Married? <small>(Optional)</small></legend>
                  <div className="profile-card__choices">
                    {["Yes", "No"].map((answer) => (
                      <button
                        className={profile.married === answer ? "is-selected" : ""}
                        key={answer}
                        type="button"
                        aria-pressed={profile.married === answer}
                        onClick={() =>
                          setProfile((current) => ({
                            ...current,
                            married: current.married === answer ? "" : answer,
                          }))
                        }
                      >
                        {answer}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            </form>
          </>
        ) : (
          <section className="profile-page__orders" aria-labelledby="orders-title">
            <h1 id="orders-title">Your Orders</h1>
            {ordersData.length ? (
              ordersData.map((order) => (
                <article className="profile-order" key={order.id}>
                  <div className="profile-order__ticket">
                    <img className="profile-order__poster" src={order.poster} alt={`${order.title} poster`} />
                    <div className="profile-order__details">
                      <h2>{order.title}</h2>
                      <p className="profile-order__format">{order.format}</p>
                      <p className="profile-order__showtime">
                        {order.datetime} - {order.cinema}
                      </p>
                      <p>Quantity: {order.quantity}</p>
                      <p className="profile-order__seats">
                        <FaChair aria-hidden="true" />
                        <span>{order.seats}</span>
                      </p>
                    </div>
                    <span className="profile-order__ticket-label">M-Ticket</span>
                    <div className="profile-order__price">
                      <span>Ticket: ₹{order.ticket.toFixed(2)} + Convenience Fees: ₹{order.fee.toFixed(2)}</span>
                      <strong>₹{order.total.toFixed(2)}</strong>
                    </div>
                  </div>
                  <dl className="profile-order__meta">
                    <div>
                      <dt>Booking Date &amp; Time</dt>
                      <dd>{order.bookingTime}</dd>
                    </div>
                    <div>
                      <dt>Payment Method</dt>
                      <dd>{order.paymentMethod}</dd>
                    </div>
                    <div>
                      <dt>Booking ID</dt>
                      <dd>{order.id}</dd>
                    </div>
                  </dl>
                </article>
              ))
            ) : (
              <div className="profile-card profile-page__empty-orders">
                <p>Your bookings will appear here once you book a ticket.</p>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
};

export default Profile;
