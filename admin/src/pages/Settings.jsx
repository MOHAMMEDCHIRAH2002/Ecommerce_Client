import { useState } from "react";

export default function Settings() {
  const [deliveryFee, setDeliveryFee] = useState(
    localStorage.getItem("deliveryFee") || "0"
  );

  const handleSave = () => {
    localStorage.setItem("deliveryFee", deliveryFee);
    alert("Settings saved!");
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Settings</h2>

      <div className="bg-white rounded-2xl border p-6 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Delivery Configuration</h3>

        <div className="max-w-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Default Delivery Fee ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={deliveryFee}
              onChange={(e) => setDeliveryFee(e.target.value)}
              className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
            />
          </div>

          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-green-500 text-white font-medium hover:shadow-lg transition"
          >
            Save Settings
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl p-6">
        <h3 className="font-semibold text-gray-900 mb-2">About</h3>
        <p className="text-sm text-gray-600">
          ShopCOD Admin Dashboard v1.0 - Manage your e-commerce platform with ease.
        </p>
      </div>
    </div>
  );
}
