"use client";

import PageHeader, { PageHeaderTypes } from "@/components/shared/page-header";

type TableLayoutProps = {
  data: unknown[];
  header: string;
  fileName: string;
  lang: string;
  showGridListToggle?: boolean;
} & PageHeaderTypes;

export default function TableLayout({
  data,
  header,
  fileName,
  children,
  lang,
  showGridListToggle = false,
  ...props
}: React.PropsWithChildren<TableLayoutProps>) {
  return (
    <>
      <PageHeader {...props} lang={lang}>
        <div className="mt-4 flex items-center gap-3 @lg:mt-0">
          {/* <ExportButton
            lang={lang}
            data={data}
            fileName={fileName}
            header={header}
          /> */}

          {/* <ImportButton title={'Import File'} /> */}
        </div>
      </PageHeader>

      {children}
    </>
  );
}
