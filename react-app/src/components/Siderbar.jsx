import { useState } from "react";

export const Siderbar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <nav>
      <button onClick={() => setIsExpanded(!isExpanded)}>
        Overview
        <span className={`indicator ${isExpanded ? "down" : "right"}`}>
          &#9650;
        </span>
      </button>
      {isExpanded && (
        <ul>
          <li> Section 1</li>
          <li> Section 2</li>
          <li> Section 3</li>
          <li> Section 4</li>
        </ul>
      )}
    </nav>
  );
};
