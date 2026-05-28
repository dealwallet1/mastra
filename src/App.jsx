import { useState } from "react";
import { mastraClient } from "./lib/mastra";

function App() {
  const [city, setCity] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const agent = mastraClient.getAgent("weatherAgent");

    const response = await agent.generate({
      messages: [
        {
          role: "user",
          content: `Weather in ${city}`,
        },
      ],
    });

    setResult(response.text);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Mastra AI Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />

        <button type="submit">Get Weather</button>
      </form>

      <p>{result}</p>
    </div>
  );
}

export default App;