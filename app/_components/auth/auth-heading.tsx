type AuthHeadingProps = {
  title: string;
  description: string;
  email?: string;
};

export function AuthHeading({ title, description, email }: AuthHeadingProps) {
  return (
    <>
      <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">{title}</h1>
      <p className="mt-3 text-sm text-foreground/55">
        {description}
        {email ? (
          <>
            {" "}
            <span className="font-medium break-all text-foreground">{email}</span>.
          </>
        ) : null}
      </p>
    </>
  );
}
