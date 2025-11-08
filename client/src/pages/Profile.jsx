import React, { useEffect, useState } from "react";
import { getProfile, checkoutHistory } from "../api/api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log(user)

  const fetchProfile = async () => {
    try {
      const { data } = await getProfile();
      setUser(data);
    } catch (err) {
      console.error("Error fetching profile:", err);
      alert(err.data?.message || "Something went wrong")
    }
  };

  const fetchHistory = async () => {
    try {
      const { data } = await checkoutHistory();
      setHistory(data);
    } catch (err) {
      console.error("Error fetching receipts:", err);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchProfile();
      await fetchHistory();
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  if (!user) return <div className="text-center mt-10 text-red-500">User not found.</div>;

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 mt-10">
      {/* Profile Header */}
      <div className="border-b pb-4 mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">My Profile</h2>
          <p className="text-gray-500">Personal information</p>
        </div>
        <div className="rounded-full bg-blue-100 text-blue-600 font-semibold px-4 py-2">
          {user.email}
        </div>
      </div>

      {/* User Info */}
      <div className="mb-10">
        <p className="text-lg text-gray-800">
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p className="text-lg text-gray-800">
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <p className="text-gray-500 mt-1">
          Member since {new Date(user.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Checkout History */}
      <div>
        <h3 className="text-2xl font-semibold mb-4">🧾 Checkout History</h3>
        {history?.length === 0 ? (
          <p className="text-gray-600">No previous purchases found.</p>
        ) : (
          <div className="space-y-3">
            {history.map((r) => (
              <div
                key={r._id}
                className="border border-gray-200 rounded-xl p-4 bg-gray-50 hover:bg-gray-100 transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800">
                    Total: ${r.total.toFixed(2)}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {new Date(r.createdAt).toLocaleString()}
                  </span>
                </div>
                {r.items && (
                  <ul className="text-sm text-gray-700 list-disc ml-5">
                    {r.items.map((item) => (
                      <li key={item.productId}>
                        {item.title} × {item.qty} — ${item.price}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
