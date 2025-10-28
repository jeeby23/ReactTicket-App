import { useState } from "react";

export default function useVisibilityToggle(initialVisible = true) {
  const [visible, setVisible] = useState(initialVisible);

  function toggle() {
    setVisible((prev) => !prev);
  }

  return { visible, toggle };
}