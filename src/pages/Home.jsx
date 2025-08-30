import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.value === 'prebuilt') {
      navigate('/timeline');
    } else if (e.target.value === 'custom') {
      navigate('/customtimeline');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FFEAE2]">
      <label htmlFor="timeline-type" className="mb-2 text-lg font-semibold">Choose Timeline Type:</label>
      <select
        id="timeline-type"
        onChange={handleChange}
        defaultValue=""
        className="border border-gray-600 rounded p-2"
      >
        <option value="" disabled>Select...</option>
        <option value="prebuilt">Pre-built</option>
        <option value="custom">Custom</option>
      </select>
    </div>
  );
};

export default Home;