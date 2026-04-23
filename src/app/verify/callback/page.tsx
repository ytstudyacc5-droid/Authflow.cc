export default function VerifyCallbackPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-xl rounded-2xl border border-brand-border bg-brand-surface p-8 text-center">
        <h1 className="text-3xl font-black">Processing Verification</h1>
        <p className="mt-3 text-brand-muted">
          authflow.cc is finalizing your Discord verification. You will be redirected shortly.
        </p>
      </div>
    </div>
  );
}
