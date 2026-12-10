import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)} {...props} />;
}

export function SectionHeading({
  id,
  title,
  children,
  className,
}: {
  id?: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 max-w-2xl sm:mb-12", className)}>
      <h2 id={id} className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-[2.5rem]">
        {title}
      </h2>
      {children ? <p className="mt-3 text-[1.0625rem] leading-relaxed text-body">{children}</p> : null}
    </div>
  );
}
