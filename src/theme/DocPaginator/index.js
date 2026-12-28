import React from 'react';
import DocPaginator from '@theme-original/DocPaginator';
import PaginatorNavLink from '@theme/PaginatorNavLink';
import {useDocsVersion} from '@docusaurus/plugin-content-docs/client';

// Danish labels in the user help, the original in FP V1.
export default function DocPaginatorWrapper(props) {
  const {version} = useDocsVersion();
  const {previous, next} = props;
  if (version === '1') {
    return <DocPaginator {...props} />;
  }
  return (
    <nav className="docusaurus-mt-lg pagination-nav" aria-label="Flere vejledninger">
      {previous && <PaginatorNavLink {...previous} subLabel="Forrige" />}
      {next && <PaginatorNavLink {...next} subLabel="Næste" isNext />}
    </nav>
  );
}
