"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState("00:00:00");
  const [binaryTime, setBinaryTime] = useState({ h: [], m: [], s: [] });

  const fetchBinaryTime = async () => {
    try {
      const res = await fetch("http://localhost:3001/binary-now");
      const data = await res.json();

      setTime(data.time);
      setBinaryTime(data.binary);
    } catch (err) {
      console.error("Ошибка получения бинарного времени:", err);
    }
  };

  useEffect(() => {
    fetchBinaryTime();
    const interval = setInterval(fetchBinaryTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const renderColumn = (bits) =>
    bits.map((bit, i) => (
      <div
        key={i}
        style={{
          width: "30px",
          height: "30px",
          borderRadius: "50%",
          backgroundColor: bit ? "#22c55e" : "#1f2937",
          margin: "10px",
        }}
      />
    ));

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      {/* Оригинальное время */}
      <div className="text-6xl font-bold mb-12">{time}</div>

      {/* Бинарные часы */}
      <div className="flex space-x-12"> {/* отступ между колонками */}
        <div className="flex flex-col items-center">
          <div className="mb-4 text-lg">H</div>
          {renderColumn(binaryTime.h)}
        </div>
        <div className="flex flex-col items-center">
          <div className="mb-4 text-lg">M</div>
          {renderColumn(binaryTime.m)}
        </div>
        <div className="flex flex-col items-center">
          <div className="mb-4 text-lg">S</div>
          {renderColumn(binaryTime.s)}
        </div>
      </div>
    </div>
  );
}
