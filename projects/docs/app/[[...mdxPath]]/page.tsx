import {importPage} from 'nextra/pages';
import {useMDXComponents} from '../../mdx-components';
import {Wrapper} from 'nextra-theme-docs';

export default async function Page(props: {params: Promise<{mdxPath?: string[]}>}) {
  const params = await props.params;
  const {default: MDXContent, toc, metadata} = await importPage(params.mdxPath);
  return (
    // @ts-ignore
    <Wrapper toc={toc} metadata={metadata}>
      <MDXContent />
    </Wrapper>
  );
}
