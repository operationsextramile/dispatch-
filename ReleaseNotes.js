"use client";

import { useEffect, useState } from "react";

export default function Admin() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    truck: "",
    client: "",
    leave: "",
  });

  // Load saved jobs safely (browser only)
  useEffect(() => {
    const saved = localStorage.getItem("jobs");
    if (saved) {
      setJobs(JSON.parse(saved));
    }
  }, []);

  function addJob() {
    if (!form.truck || !form.client || !form.leave) return;

    const updated = [...jobs, form];

    setJobs(updated);
    localStorage.setItem("jobs", JSON.stringify(updated));

    setForm({ truck: "", client: "", leave: "" });
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Dispatch Admin Panel</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Truck #"
          value={form.truck}
          onChange={(e) => setForm({ ...form, truck: e.target.value })}
        />

        <input
          placeholder="Client"
          value={form.client}
          onChange={(e) => setForm({ ...form, client: e.target.value })}
        />

        <input
          placeholder="Leave Time (07:30:00)"
          value={form.leave}
          onChange={(e) => setForm({ ...form, leave: e.target.value })}
        />

        <button onClick={addJob} style={{ marginLeft: 10 }}>
          Add Job
        </button>
      </div>

      <h3>Saved Jobs</h3>

      {jobs.length === 0 && <p>No jobs yet</p>}

      {jobs.map((j, i) => (
        <div key={i}>
          Truck {j.truck} - {j.client} - {j.leave}
        </div>
      ))}
    </div>
  );
}
