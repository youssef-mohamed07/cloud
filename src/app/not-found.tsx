import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="gradient-text text-8xl font-bold">404</span>
      <h1 className="mt-4 text-2xl font-semibold text-white">This page drifted into the cloud</h1>
      <p className="mt-2 text-slate-400">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/dashboard">
          Go to Dashboard
          <ArrowRightIcon className="h-4 w-4" />
        </ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Home
        </ButtonLink>
      </div>
    </div>
  );
}
