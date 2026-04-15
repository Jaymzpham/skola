import Projekt from "../components/Projekt";
import usePageTitle from '../hooks/usePageTitle';

function OmProjekt() {
  usePageTitle('Projekt');

  return (
    <>
      <Projekt />
    </>
  );
}

export default OmProjekt;
