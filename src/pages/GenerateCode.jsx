import { useState } from "react";

function CodeGenerator() {
  const [code, setCode] = useState("");

  const getCode = async () => {
    const res = await fetch("http://localhost:5000/generate-code");
    const data = await res.json();
    setCode(data.code);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <button
        onClick={getCode}
        className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-green-700"
      >
        Gjenero Kodin
      </button>
      {code && (
        <h2 className="text-2xl font-bold text-green-700">
          Kodi yt: {code}
        </h2>
      )}
    </div>
  );
}

export default CodeGenerator;
