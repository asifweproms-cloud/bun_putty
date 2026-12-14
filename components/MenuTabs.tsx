"use client";

import { useState } from "react";
import { menuCategories } from "@/data/menu";

export default function MenuTabs() {
  const [active, setActive] = useState(menuCategories[0].id);
  const category = menuCategories.find((c) => c.id === active) ?? menuCategories[0];

  return (
    <div className="menu-tabs-wrap" id="full-menu">
      <div className="menu-tabs" role="tablist" aria-label="Menu categories">
        {menuCategories.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={c.id === active}
            className={c.id === active ? "tab active" : "tab"}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="menu-panel" role="tabpanel">
        <ul className="price-list">
          {category.items.map((item) => (
            <li key={item.name} className="price-row">
              <span className="price-name">
                {item.name}
                {item.note && <small>{item.note}</small>}
              </span>
              <span className="price-dots" aria-hidden="true" />
              <span className="price-value">{item.price}</span>
            </li>
          ))}
        </ul>
        {category.footerNote && <p className="menu-note">{category.footerNote}</p>}
      </div>
    </div>
  );
}
