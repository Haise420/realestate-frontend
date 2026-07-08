// src/pages/DebugPage.tsx

import { useState } from "react";
import api from "../api/axios";

export default function DebugPage() {
  const [data, setData] = useState<any>(null);

  const fetchData = async () => {
    const res = await api.get("properties/");
    setData(res.data);
  };

  return (
    <div>
      <h1>DEBUG PANEL</h1>
      <button onClick={fetchData}>FETCH</button>

      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}