import { useState, useEffect } from "react"

const DigitalClock = () => {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date())
        }, 1000);

        return () => clearInterval(intervalId);
    }, [])

    const formateTime = () => {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;

        return `${pasZero(hours)}:${pasZero(minutes)}:${pasZero(seconds)} ${ampm}`
    }
    function pasZero(number) {
        return (number < 10 ? '0' : '') + number
    }
    return (
        <div className="clock-container">
            <div className="clock">
                <span>{formateTime()}</span>
            </div>
        </div>
    )
}

export default DigitalClock
