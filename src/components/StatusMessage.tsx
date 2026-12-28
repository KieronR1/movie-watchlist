import { Button } from "./Button";

interface StatusMessageProps{
    kind: "loading" | "error" | "empty";
    message: string;
    onRetry?: () => void;
}

export function StatusMessage({kind, message, onRetry}: StatusMessageProps) {
    return (
       <div role={kind === "error" ? "alert" : "status"}>
        <p>{message}</p>
        {onRetry && <Button onClick={onRetry}>Try Again</Button>}
       </div>
);
}