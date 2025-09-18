import React from "react";
import MarkdownPreview from "@uiw/react-markdown-preview";

type Props = {
  content: string;
  className?: string;
};

export default function MarkdownView({ content, className }: Props) {
  return (
    <div data-color-mode="light" className={className}>
      <MarkdownPreview source={content} />
    </div>
  );
}
