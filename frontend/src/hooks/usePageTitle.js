import { useEffect } from 'react';

const BASE_TITLE = 'Min Portfolio';

function usePageTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${BASE_TITLE}` : BASE_TITLE;
  }, [pageTitle]);
}

export default usePageTitle;
