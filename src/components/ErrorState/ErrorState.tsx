import { UiButton, UiState, UiStateTitle } from "styles/shared.styles";
import { ErrorStateProps } from "./errorStateProps";

const ErrorState = ({ message, onRetry }: ErrorStateProps) => {
    return (
        <UiState $error role="alert">
            <UiStateTitle>Could not load incidents</UiStateTitle>
            <p>{message ?? "Unexpected error."}</p>
            {onRetry ? (
                <UiButton type="button" onClick={onRetry}>
                    Retry
                </UiButton>
            ) : null}
        </UiState>
    );
}

export default ErrorState;
