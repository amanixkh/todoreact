import { useState, useEffect, useRef } from "react";

import background from "./assets/Studio Ghibli GIF by TIFF.gif";
import musicFile from "./assets/B1epqL_rCb4.m4a";

function App() {
  const [showApp, setShowApp] = useState(false);

  const [time, setTime] = useState(1500);
  const [minutes, setMinutes] = useState("");

  const [taskText, setTaskText] = useState("");
  const [deadline, setDeadline] = useState("");

  const [tasks, setTasks] = useState([]);
  const [points, setPoints] = useState(0);

  const [musicPlaying, setMusicPlaying] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const audioRef = useRef(null);

  // Music volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.25;
    }
  }, []);

  // Timer
  useEffect(() => {
    if (!isRunning) return;

    if (time <= 0) {
      setIsRunning(false);

      createFlowers();

      alert("Focus session completed");

      return;
    }

    const timer = setInterval(() => {
      setTime((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, time]);

  // Start application
  const openApp = () => {
    setShowApp(true);

    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setMusicPlaying(true);
        })
        .catch(() => {
          setMusicPlaying(false);
        });
    }
  };

  // Start timer
  const startTimer = () => {
    const selectedMinutes = Number(minutes);

    const newTime =
      selectedMinutes > 0
        ? selectedMinutes * 60
        : 1500;

    setTime(newTime);
    setIsRunning(true);
  };

  // Stop timer
  const stopTimer = () => {
    setIsRunning(false);
  };

  // Add task
  const addTask = () => {
    const text = taskText.trim();

    if (text === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: text,
      deadline: deadline,
      done: false,
    };

    setTasks((prevTasks) => [
      ...prevTasks,
      newTask,
    ]);

    setTaskText("");
    setDeadline("");
  };

  // Complete task
  const completeTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id && !task.done) {
          setPoints((prevPoints) => prevPoints + 10);

          createFlowers();

          return {
            ...task,
            done: true,
          };
        }

        return task;
      })
    );
  };

  // Music
  const toggleMusic = () => {
    if (!audioRef.current) {
      return;
    }

    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => {
          setMusicPlaying(true);
        })
        .catch(() => {});
    } else {
      audioRef.current.pause();
      setMusicPlaying(false);
    }
  };

  // Flowers animation
  const createFlowers = () => {
    for (let i = 0; i < 20; i++) {
      const flower = document.createElement("div");

      flower.innerHTML = "❀";

      flower.style.position = "fixed";
      flower.style.top = "-20px";
      flower.style.left =
        Math.random() * 100 + "vw";

      flower.style.fontSize = "25px";
      flower.style.color = "#6f8d60";

      flower.style.animation =
        "fall 5s linear forwards";

      flower.style.zIndex = "9999";
      flower.style.pointerEvents = "none";

      document.body.appendChild(flower);

      setTimeout(() => {
        flower.remove();
      }, 5000);
    }
  };

  // Format timer
  const formatTime = () => {
    const min = Math.floor(time / 60);
    const sec = time % 60;

    return `${min}:${sec < 10 ? "0" + sec : sec}`;
  };

  return (
    <>
      {!showApp && (
        <section
          id="welcome"
          className="landing"
          style={{
            backgroundImage: `url("${background}")`,
          }}
        >
          <div className="overlay"></div>

          <div className="welcome-card">
            <span className="material-symbols-rounded main-icon">
              spa
            </span>

            <h1>Focus & Bloom</h1>

            <p>
              A peaceful place to organize your day,
              build habits and grow your focus.
            </p>

            <button
              onClick={openApp}
              className="start-button"
            >
              <span className="material-symbols-rounded">
                play_arrow
              </span>

              Start Journey
            </button>
          </div>
        </section>
      )}

      {showApp && (
        <section
          id="app"
          style={{
            backgroundImage: `url("${background}")`,
          }}
        >
          <header>
            <div className="logo">
              <span className="material-symbols-rounded">
                checklist
              </span>

              <h2>Focus & Bloom</h2>
            </div>
          </header>

          <main className="container">

            {/* TIMER */}

            <div className="card timer-card">
              <div className="title">
                <span className="material-symbols-rounded">
                  timer
                </span>

                <h3>Focus Timer</h3>
              </div>

              <div
                id="timer"
                className="timer"
              >
                {formatTime()}
              </div>

              <input
                type="number"
                placeholder="Minutes"
                value={minutes}
                onChange={(e) =>
                  setMinutes(e.target.value)
                }
              />

              <div className="buttons">

                <button onClick={startTimer}>
                  <span className="material-symbols-rounded">
                    play_arrow
                  </span>

                  Start
                </button>

                <button onClick={stopTimer}>
                  <span className="material-symbols-rounded">
                    stop
                  </span>

                  Stop
                </button>

              </div>
            </div>

            {/* TASKS */}

            <div className="card">

              <div className="title">
                <span className="material-symbols-rounded">
                  task
                </span>

                <h3>Tasks</h3>
              </div>

              <textarea
                id="input"
                placeholder="Write your task..."
                value={taskText}
                onChange={(e) =>
                  setTaskText(e.target.value)
                }
              />

              <input
                type="datetime-local"
                id="deadline"
                value={deadline}
                onChange={(e) =>
                  setDeadline(e.target.value)
                }
              />

              <button
                onClick={addTask}
                className="add-btn"
              >
                <span className="material-symbols-rounded">
                  add
                </span>

                Add Task
              </button>

            </div>

            {/* TASK LIST */}

            <div id="list">

              {tasks.map((task) => (

                <div
                  key={task.id}
                  className={`note ${
                    task.done ? "done" : ""
                  }`}
                >

                  <button
                    onClick={() =>
                      completeTask(task.id)
                    }
                  >
                    <span className="material-symbols-rounded">
                      check
                    </span>
                  </button>

                  <p>{task.text}</p>

                  <small>
                    Deadline:{" "}
                    {task.deadline ||
                      "No deadline"}
                  </small>

                </div>

              ))}

            </div>

            {/* POINTS */}

            <div className="points">

              <span className="material-symbols-rounded">
                workspace_premium
              </span>

              <span id="points">
                {points}
              </span>

              Points

            </div>

          </main>
        </section>
      )}

      {/* MUSIC */}

      <div className="music-box">

        <button onClick={toggleMusic}>

          <span className="material-symbols-rounded">
            music_note
          </span>

          {musicPlaying
            ? "Pause"
            : "Music"}

        </button>

        <audio
          ref={audioRef}
          loop
          preload="auto"
        >
          <source
            src={musicFile}
            type="audio/mp4"
          />
        </audio>

      </div>
    </>
  );
}

export default App;