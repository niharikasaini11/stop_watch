import { Button, setRef, Stack } from "@mui/material";
import { FaPlay, FaPause } from "react-icons/fa";
import "./App.css";
import { useRef, useState } from "react";

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsrunning] = useState(false);
  const timeRef = useRef(null);

  const handleToggle = () => {
    if (isRunning) {
      console.log(timeRef.current);
      clearInterval(timeRef.current);
      setIsrunning(false);
    } else {
      setIsrunning(true);
      timeRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 200);
      }, 200);
    }
  };

  const formateTime = (time) => {
    const hour = `0${Math.floor((time / 3600000) % 24)}`.slice(-2);
    const minute = `0${Math.floor((time / 60000) % 60)}`.slice(-2);
    const second = `0${Math.floor((time / 1000) % 60)}`.slice(-2);
    const millisecond = `0${(time / 1000) % 10}`.slice(-2);

    return `${hour}:${minute}:${second}:${millisecond}`;
  };

  const handleReset = () => {
    clearInterval(timeRef.current);
    setIsrunning(false);
    setTime(0);
  };

  return (
    <>
      <div className="app">
        <div className="container">
          <div
            className="total_amount_card"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(253, 230, 90, 100%),rgba(204, 254, 87, 100%))`,
            }}
          >
            <div className="right">
              <svg
                onClick={handleReset}
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M20 12a8 8 0 1 1-2.34-5.66"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 4v6h-6"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="card_text">
              <h3 className="total_amount_heading">{formateTime(time)}</h3>
            </div>
          </div>
          <form>
            <div className="button_collection">
              <Stack className="center_button" spacing={2} direction="row">
                <Button
                  onClick={handleToggle}
                  variant="contained"
                  className="btn_one"
                >
                  {isRunning ? (
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="black"
                    >
                      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                    </svg>
                  ) : (
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="black"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </Button>
              </Stack>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
