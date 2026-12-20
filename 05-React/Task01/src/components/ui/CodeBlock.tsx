import type { CodeSample } from "@/types/content";
import { cn } from "@/lib/styles";

interface CodeBlockProps {
  sample: CodeSample;
  className?: string;
}

export function CodeBlock({ sample, className }: CodeBlockProps) {
  return (
    <figure className={cn("bg-code text-code-fg overflow-hidden rounded-md", className)}>
      <figcaption className="border-code-line border-b px-4 py-2 font-mono text-xs text-[#c9bdb1]">
        {sample.filename}
      </figcaption>
      {/* tabIndex permite rolar o código pelo teclado */}
      <pre tabIndex={0} className="overflow-x-auto p-4 text-[13px] leading-relaxed sm:p-5">
        <code className="font-mono">{sample.code}</code>
      </pre>
    </figure>
  );
}
