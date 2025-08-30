import React, { useState } from "react";

const initialEvent = { title: "", date: "", details: "", done: false };

const CustomTimeline = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialEvent);
  const [editIndex, setEditIndex] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle checkbox toggle for an event
  const handleCheckbox = (idx) => {
    const updated = [...events];
    updated[idx].done = !updated[idx].done;
    setEvents(updated);
  };

  // Add or update event
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date) return;
    if (editIndex !== null) {
      // Update
      const updated = [...events];
      updated[editIndex] = form;
      setEvents(updated);
      setEditIndex(null);
    } else {
      // Add
      setEvents([...events, form]);
    }
    setForm(initialEvent);
  };

  // Edit event
  const handleEdit = (idx) => {
    setForm(events[idx]);
    setEditIndex(idx);
  };

  // Delete event
  const handleDelete = (idx) => {
    setEvents(events.filter((_, i) => i !== idx));
    if (editIndex === idx) {
      setForm(initialEvent);
      setEditIndex(null);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setForm(initialEvent);
    setEditIndex(null);
  };

  return (
    <div className="min-h-screen bg-[#FFEAE2] flex flex-col items-center py-8">
      <h1 className="text-2xl font-bold mb-6">Custom Timeline</h1>
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row gap-2 mb-8 bg-white p-4 rounded shadow"
      >
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="date"
          type="date"
          placeholder="Date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="details"
          placeholder="Details"
          value={form.details}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-orange-500 text-white px-4 py-2 rounded"
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
        {editIndex !== null && (
          <button
            type="button"
            onClick={handleCancel}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </form>

      {/* Timeline */}
      <div className="w-full max-w-2xl">
        {events.length === 0 ? (
          <p className="text-center text-gray-500">No events yet.</p>
        ) : (
          <ul className="relative border-l-2 border-orange-400">
            {events.map((event, idx) => (
              <li key={idx} className="mb-8 ml-6">
                <div className="absolute w-4 h-4 bg-orange-400 rounded-full -left-2 border-2 border-white"></div>
                <div className="bg-white p-4 rounded shadow flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className={`font-bold text-lg ${event.done ? "line-through text-gray-400" : ""}`}>{event.title}</div>
                    <div className="text-sm text-gray-500">{event.date}</div>
                    <div className="text-gray-700">{event.details}</div>
                  </div>
                  <div className="mt-2 md:mt-0 flex gap-2 items-center">
                    <button
                      onClick={() => handleEdit(idx)}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(idx)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                    <label className="flex items-center gap-1 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={event.done}
                        onChange={() => handleCheckbox(idx)}
                        className="accent-orange-500"
                      />
                      <span className="text-sm">Done</span>
                    </label>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CustomTimeline;