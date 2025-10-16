"use client";

import { useState } from "react";

export default function Home() {
  const districts = ["Sangli", "Satara", "Kolhapur"];
  const talukas = {
    Sangli: ["Walwa", "Khanapur", "Miraj"],
    Satara: ["Patan", "Karad", "Khatav"],
    Kolhapur: ["Gadhinglaj", "Panhala", "Chandgad"],
  };
  const villages = {
    Walwa: ["Lavandmachi", "Kolhe", "Shirala"],
    Khanapur: ["Akluj", "Borgaon"],
    Miraj: ["Miraj City", "Pipalgaon"],
    Patan: ["Patan Village 1", "Patan Village 2"],
    Karad: ["Karad Village 1"],
    Khatav: ["Khatav Village 1"],
    Gadhinglaj: ["Gadhinglaj Village 1"],
    Panhala: ["Panhala Village 1"],
    Chandgad: ["Chandgad Village 1"],
  };

  const [formData, setFormData] = useState({
    district: "",
    taluka: "",
    village: "",
    image: null,
    file: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [fileName, setFileName] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "district") {
      setFormData({ ...formData, district: value, taluka: "", village: "" });
    } else if (name === "taluka") {
      setFormData({ ...formData, taluka: value, village: "" });
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });

    if (name === "image") setImagePreview(URL.createObjectURL(files[0]));
    else if (name === "file") setFileName(files[0]?.name);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: "#0A1931" }}
    >
      <form
        action={process.env.FORMSPREE_API_KEY} // <-- Replace with your Formspree ID
        method="POST"
        encType="multipart/form-data"
        style={{ backgroundColor: "rgba(138, 111, 180, 0.4)" }}
        className="w-full max-w-lg backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-6 drop-shadow-md">
          Village Form
        </h2>

        {/* District Dropdown */}
        <div>
          <label className="block mb-1 font-semibold text-black">
            District
          </label>
          <select
            name="district"
            value={formData.district}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/10 text-white shadow-md backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 hover:shadow-lg transition duration-300"
            required
          >
            <option value="" className="text-gray-800">
              Select District
            </option>
            {districts.map((dist) => (
              <option key={dist} value={dist} className="text-gray-800">
                {dist}
              </option>
            ))}
          </select>
        </div>

        {/* Taluka Dropdown */}
        <div>
          <label className="block mb-1 font-semibold text-black">Taluka</label>
          <select
            name="taluka"
            value={formData.taluka}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/10 text-white shadow-md backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 hover:shadow-lg transition duration-300 disabled:opacity-50"
            required
            disabled={!formData.district}
          >
            <option value="" className="text-gray-800">
              Select Taluka
            </option>
            {formData.district &&
              talukas[formData.district].map((tal) => (
                <option key={tal} value={tal} className="text-gray-800">
                  {tal}
                </option>
              ))}
          </select>
        </div>

        {/* Village Dropdown */}
        <div>
          <label className="block mb-1 font-semibold text-black">Village</label>
          <select
            name="village"
            value={formData.village}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-white/30 bg-white/10 text-white shadow-md backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 hover:shadow-lg transition duration-300 disabled:opacity-50"
            required
            disabled={!formData.taluka}
          >
            <option value="" className="text-gray-800">
              Select Village
            </option>
            {formData.taluka &&
              villages[formData.taluka].map((village) => (
                <option key={village} value={village} className="text-gray-800">
                  {village}
                </option>
              ))}
          </select>
        </div>

        {/* Image Upload */}
        {/* <div>
          <label className="block mb-1 font-semibold text-black">
            Upload Image
          </label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full rounded-xl border border-white/30 bg-white/10 text-white p-2 shadow-md hover:shadow-lg backdrop-blur-md transition"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="mt-2 h-32 w-full object-cover rounded-xl border border-white/20 shadow-md"
            />
          )}
        </div> */}

        {/* File Upload */}
        {/* <div>
          <label className="block mb-1 font-semibold text-black">
            Upload File
          </label>
          <input
            type="file"
            name="file"
            onChange={handleFileChange}
            className="w-full rounded-xl border border-white/30 bg-white/10 text-white p-2 shadow-md hover:shadow-lg backdrop-blur-md transition"
          />
          {fileName && (
            <p className="mt-1 text-gray-300">Selected file: {fileName}</p>
          )}
        </div> */}

        <button
          type="submit"
          className="w-full bg-purple-700/90 text-white py-3 rounded-2xl font-semibold hover:bg-purple-800/90 transition duration-300 shadow-lg hover:shadow-xl backdrop-blur-md"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
