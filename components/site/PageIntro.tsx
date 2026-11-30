type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="max-w-4xl">
      <p className="w-fit rounded-full bg-white px-5 py-2 text-sm font-bold text-primary">{eyebrow}</p>
      <h1 className="mt-5 text-3xl font-black leading-tight sm:mt-6 sm:text-4xl lg:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-black/70 sm:mt-5 sm:text-base sm:leading-8">{description}</p>
    </header>
  );
}