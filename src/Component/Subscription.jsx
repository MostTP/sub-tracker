import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Subscription = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [renewalDate, setRenewalDate] = useState('');

  // Fetch subscriptions
  useEffect(() => {
    const fetchSubscriptions = async () => {
      const res = await axios.get('/subscriptions', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      setSubscriptions(res.data);
    };
    fetchSubscriptions();
  }, []);

  // Add a subscription
  const handleAddSubscription = async () => {
    const newSub = { name, cost, renewalDate };
    await axios.post('/subscriptions', newSub, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
    setSubscriptions([...subscriptions, newSub]);
  };

  return (
    <div>
      <h2>Manage Subscriptions</h2>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Subscription Name" />
      <input type="text" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="Cost" />
      <input type="date" value={renewalDate} onChange={(e) => setRenewalDate(e.target.value)} />
      <button onClick={handleAddSubscription}>Add Subscription</button>
      <ul>
        {subscriptions.map((sub) => (
          <li key={sub.id}>{sub.name} - ${sub.cost} - {sub.renewalDate}</li>
        ))}
      </ul>
    </div>
  );
};

export default Subscription;
