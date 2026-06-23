"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [now, setNow] = useState(new Date());

  const [jobs] = useState([
    { truck: 1, client: "Smith Move", leave: "07:15:00" },
    { truck: 2, client: "Johnson Move", leave: "07:40:00" },
    { truck: 3, client: "Miller Move", leave: "08:10:00" },
    { truck: 4, client: "Brown Move", leave: "08:45:00" },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  function getSecondsLeft(timeStr) {
    const [h, m, s] = timeStr.split(":");
    const target = new Date();
    target.setHours(Number(h), Number(m), Number(s || 0), 0);
    return Math.floor((target - new Date()) / 1000);
  }

  function format(sec) {
    if (sec <= 0) return "DEPART";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  function getStatus(sec) {
    if (sec <= 0) return { color: "#ff3b30", text: "LEAVE NOW" };
    if (sec <= 300) return { color: "#ff9500", text: "5 MIN WARNING" };
    return { color: "#34c759", text: "ON TIME" };
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>EXTRA MILE DISPATCH</div>
        <div>{now.toLocaleTimeString()}</div>
      </div>

      <div style={styles.board}>
        {jobs.map((job) => {
          const sec = getSecondsLeft(job.leave);
          const status = getStatus(sec);

          return (
            <div
              key={job.truck}
              style={{
                ...styles.row,
                borderLeft: `12px solid ${status.color}`,
              }}
            >
              <div style={styles.col}>TRUCK {job.truck}</div>
              <div style={styles.col}>{job.client}</div>
              <div style={styles.col}>LEAVE: {job.leave}</div>

              <div style={styles.timerBox}>
                <div style={styles.timer}>{format(sec)}</div>
                <div style={styles.status}>{status.text}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#0b0f14",
    color: "white",
    height: "100vh",
    padding: "20px",
    fontFamily: "Arial",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "26px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  board: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    background: "#121821",
    padding: "18px",
    borderRadius: "10px",
    alignItems: "center",
  },
  col: {
    width: "30%",
    fontSize: "20px",
  },
  timerBox: {
    width: "160px",
    textAlign: "right",
  },
  timer: {
    fontSize: "26px",
    fontWeight: "bold",
  },
  status: {
    fontSize: "14px",
    marginTop: "4px",
    opacity: 0.9,
  },
};