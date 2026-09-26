type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="max-w-4xl">
      <p className="w-fit rounded-full bg-white px-5 py-2 text-sm font-bold text-primary">{eyebrow}</p>
      <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-black/70">{description}</p>
    </header>
  );
}