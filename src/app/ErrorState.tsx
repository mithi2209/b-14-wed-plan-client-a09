

import ErrorMessage from "@/components/shared/ErrorMessage";


interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry: () => void | Promise<void>;
  retryLabel?: string;
}


const ErrorState =  ({
    title,
    message,
    onRetry,
    retryLabel,
    }: ErrorStateProps) => {

    return (

        <div>
            <ErrorMessage
                title={title}
                message={message}
                onRetry={onRetry}
                retryLabel={retryLabel}
            />
        </div>
    );
};

export default ErrorState;