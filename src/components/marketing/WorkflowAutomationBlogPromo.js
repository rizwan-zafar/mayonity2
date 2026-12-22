import Link from "next/link";

export function WorkflowAutomationBlogPromo({ className = "" }) {
  return (
    <p className={`text-sm text-muted ${className}`.trim()}>
      Looking beyond maintenance? See how we approach{" "}
      <Link href="/workflow-automation" className="text-cyan hover:underline">
        workflow automation for small business
      </Link>
      , starting with one task at a fixed price.
    </p>
  );
}