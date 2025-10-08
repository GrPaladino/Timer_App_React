import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

export default function ResultModal({ref, targetTime, remainingTime, onReset}) {
    const dialogRef = useRef();

    const userLost = remainingTime <= 0;
    const formatTime = (remainingTime / 1000).toFixed(2);
    const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialogRef.current.showModal();
            }
        }
    });
    return createPortal(
        <dialog className="result-modal" ref={dialogRef}>
            {userLost ? <h2>You lost</h2> : <h2>Your score is: {score}</h2>}
            <p>The target time was: <strong>{targetTime} seconds</strong></p>
            <p>You stopped the timer with <strong>{formatTime} seconds left</strong></p>
            <form method="dialog" onSubmit={onReset}>
                <button >Close</button>
            </form>
        </dialog>, document.getElementById("modal")
    );
}
