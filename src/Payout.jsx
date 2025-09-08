import React from 'react';

const Payout = ({ formData, handleChange, handleSubmit }) => {
  return (
    <div className="payout-container">
      <h2>Payout Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="accountHolder">Account Holder Name</label>
          <input
            type="text"
            id="accountHolder"
            name="accountHolder"
            value={formData.accountHolder}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="bankName">Bank Name</label>
          <input
            type="text"
            id="bankName"
            name="bankName"
            value={formData.bankName}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="accountNumber">Account Number</label>
          <input
            type="text"
            id="accountNumber"
            name="accountNumber"
            value={formData.accountNumber}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="routingNumber">Routing Number</label>
          <input
            type="text"
            id="routingNumber"
            name="routingNumber"
            value={formData.routingNumber}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default Payout;
