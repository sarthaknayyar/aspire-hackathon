import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const fieldClass =
  "mt-1 block w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition";

const ProfilePage = ({ setActivePage }) => {
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("user") || "{}");
      if (stored.name && document.getElementById("name"))
        document.getElementById("name").value = stored.name;
      if (stored.gender && document.getElementById("gender"))
        document.getElementById("gender").value = stored.gender;
      if (stored.state && document.getElementById("state"))
        document.getElementById("state").value = stored.state;
      if (stored.city && document.getElementById("district"))
        document.getElementById("district").value = stored.city;
      if (stored.pincode && document.getElementById("pincode"))
        document.getElementById("pincode").value = stored.pincode;
      if (stored.address && document.getElementById("address"))
        document.getElementById("address").value = stored.address;
      if (stored.phone && document.getElementById("mobile"))
        document.getElementById("mobile").value = stored.phone;
    } catch {
      // ignore invalid JSON
    }
  }, []);

  async function handleSaveProfile(event) {
    event.preventDefault();
    setSaving(true);

    const name = document.getElementById("name").value;
    const gender = document.getElementById("gender").value;
    const state = document.getElementById("state").value;
    const city = document.getElementById("district").value;
    const pincode = document.getElementById("pincode").value;
    const address = document.getElementById("address").value;
    const mobile = document.getElementById("mobile").value;

    try {
      const response = await fetch(
        "https://aspire-hackathon.onrender.com/user/profileUpdate",
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            name,
            gender,
            state,
            city,
            pincode,
            address,
            mobile,
          }),
        }
      );

      const data = await response.json();

      if (response.status === 200) {
        if (data.token) localStorage.setItem("token", data.token);
        if (data.user) localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("showProfileUpdateToast", "true");
        toast.success("Profile updated successfully!");
        setActivePage("home");
      } else {
        toast.error(data?.message || "Failed to update profile");
      }
    } catch (err) {
      console.error("Failed to update profile:", err);
      toast.error("Network error while updating profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white border border-gray-200 shadow-xs rounded-xl p-6 sm:p-8">
        <div className="pb-4 mb-6 border-b border-gray-200">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">
            Account Settings
          </p>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
            Profile Information
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Update your personal contact details and residential address.
          </p>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Name *
            </label>
            <input type="text" id="name" name="name" className={fieldClass} required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["Gender", "State", "District"].map((field) => (
              <div key={field}>
                <label
                  htmlFor={field.toLowerCase()}
                  className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
                >
                  {field} *
                </label>
                <input
                  type="text"
                  id={field.toLowerCase()}
                  name={field.toLowerCase()}
                  className={fieldClass}
                  required
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="pincode"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
              >
                Pincode
              </label>
              <input
                type="text"
                id="pincode"
                name="pincode"
                className={`${fieldClass} font-mono`}
              />
            </div>
            <div>
              <label
                htmlFor="address"
                className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
              >
                Address *
              </label>
              <input
                type="text"
                id="address"
                name="address"
                className={fieldClass}
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="mobile"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Mobile Number *
            </label>
            <input
              type="tel"
              id="mobile"
              name="mobile"
              className={fieldClass}
              required
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition shadow-xs cursor-pointer disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
