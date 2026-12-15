export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

export const container = "mx-auto w-full max-w-[100rem] px-5 sm:px-8 lg:px-12";
