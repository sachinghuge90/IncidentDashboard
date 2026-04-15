import { UiSpinner, UiState } from "styles/shared.styles";

const Loading = (props: { message?: string }) => {
  return (
    <UiState role="status" aria-live="polite">
      <UiSpinner aria-hidden />
      <p>{props.message ?? "Loading..."}</p>
    </UiState>
  );
}

export default Loading;
