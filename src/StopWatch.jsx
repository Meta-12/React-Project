import { useState, useEffect, useRef } from "react"

const StopWatch = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalId = useRef(null);
    const startTime = useRef(0);

    useEffect(() => {
        if (isRunning) {
            intervalId.current = setInterval(() => {
                setElapsedTime(Date.now() - startTime.current);
            }, 10);
        }

        return () => {
            clearInterval(intervalId.current);
        }
    }, [isRunning]);

    function start() {
        if (!isRunning) {
            setIsRunning(true);
            startTime.current = Date.now() - elapsedTime;
        }
    }
    function stop() {
        setIsRunning(false);
    }
    function reset() {
        setIsRunning(false);
        setElapsedTime(0);
        clearInterval(intervalId.current);
    }
    function formatTime() {
        let hour = Math.floor(elapsedTime / (3600000));
        let minute = Math.floor(elapsedTime / (60000) % 60);
        let second = Math.floor((elapsedTime / 1000) % 60);
        let milisecond = Math.floor((elapsedTime % 1000) / 10);

        hour = String(hour).padStart(2, '0');
        minute = String(minute).padStart(2, '0');
        second = String(second).padStart(2, '0');
        milisecond = String(milisecond).padStart(2, '0');

        return `${hour}:${minute}:${second}:${milisecond}`;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20">
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Stopwatch</h1>
                    <div className="h-1 w-20 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
                </div>

                <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 md:p-12 mb-8 border border-white/10">
                    <div className="font-mono text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 text-center tracking-wider">
                        {formatTime()}
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 justify-center">
                    <button
                        onClick={start}
                        disabled={isRunning}
                        className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200"
                    >
                        Start
                    </button>
                    <button
                        onClick={stop}
                        disabled={!isRunning}
                        className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200"
                    >
                        Stop
                    </button>
                    <button
                        onClick={reset}
                        className="px-8 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200"
                    >
                        Reset
                    </button>
                </div>
            </div>
        </div>
    )
}

export default StopWatch