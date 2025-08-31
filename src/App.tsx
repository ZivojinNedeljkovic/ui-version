import { useState } from "react";
import "./App.css";
import { Versions } from "./components/versions";
import { cn } from "./lib/utils";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="pt-[100px] pb-[1000px]">
      <Versions
        versions={[
          {
            label: "v1",
            Component: (
              <button
                className="button1"
                onClick={() => setCount((count) => count + 1)}
              >
                count is {count}
              </button>
            ),
          },
          {
            label: "v2",
            Component: (
              <button
                className={cn("button1", "bg-amber-200")}
                onClick={() => setCount((count) => count + 1)}
              >
                count number is {count}
              </button>
            ),
          },
        ]}
      />
    </div>
  );
}

export default App;
