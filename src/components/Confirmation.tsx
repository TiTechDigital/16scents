import Link from "next/link";

interface Action {
  label: string;
  href: string;
}

interface ConfirmationProps {
  title: string;
  message: string;
  primaryAction?: Action;
  secondaryAction?: Action;
}

export default function Confirmation({
  title,
  message,
  primaryAction = { label: "Kthehu në kryefaqe", href: "/" },
  secondaryAction = { label: "Shiko koleksionin", href: "/fragrances" },
}: ConfirmationProps) {
  return (
    <main className="flex min-h-svh items-center bg-petal">
      <div className="shell py-32">
        <h1 className="text-6xl lg:text-8xl">{title}</h1>
        <p className="mt-6 max-w-[44ch] text-lg">{message}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href={primaryAction.href} className="action">
            {primaryAction.label}
          </Link>
          <Link href={secondaryAction.href} className="link py-2 font-medium">
            {secondaryAction.label}
          </Link>
        </div>
      </div>
    </main>
  );
}
