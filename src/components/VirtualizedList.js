import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const ITEM_HEIGHT = 50;
const TOTAL_ITEMS = 10000;

export default function VirtualizedList() {
  const [scrollTop, setScrollTop] = useState(0);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const handleScroll = (e) => setScrollTop(e.target.scrollTop);

  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);
  const visibleCount = Math.ceil(500 / ITEM_HEIGHT);
  const endIndex = startIndex + visibleCount;

  const items = [];
  for (let i = startIndex; i <= Math.min(endIndex, TOTAL_ITEMS - 1); i++) {
    items.push(
      <div key={i} className="v-item">   
        Item #{i}
      </div>
    );
  }

  return (
    <div className="page-container">
      <button className="btn btn-primary" onClick={() => navigate("/step1")}>
        Go to Form →
      </button>

      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="v-container"       
      >
        <div style={{ height: TOTAL_ITEMS * ITEM_HEIGHT, position: "relative" }}>
          <div
            style={{
              position: "absolute",
              top: startIndex * ITEM_HEIGHT,
              width: "100%",
            }}
          >
            {items}
          </div>
        </div>
      </div>
    </div>
  );
}
