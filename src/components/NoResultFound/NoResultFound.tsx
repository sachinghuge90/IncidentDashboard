import { UiState, UiStateTitle } from "styles/shared.styles";
import { NoResultFoundProps } from "./noResultFoundProps";

const NoResultFound = ({ title, details }: NoResultFoundProps) => {
  return (
    <UiState>
      <UiStateTitle>{title ?? "No Result Found"}</UiStateTitle>
      <p>{details ?? "Try adjusting filters or clearing the search query."}</p>
    </UiState>
  );
}

export default NoResultFound;
