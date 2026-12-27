import resume from "./mccauley-bair-resume-2.pdf";

const links = [
  { label: "linkedin", href: "https://www.linkedin.com/in/mccauley-bair/" },
  { label: "resume pdf", href: resume },
];

// Sits under the instagram link on the about page, in the same style and spacing.
export default function AboutLinks() {
  return (
    <div className="flex flex-col items-start text-[14px] text-[#c94a2f] sm:mt-[9px] max-sm:-mt-[4px] max-sm:ml-[-4px]">
      {links.map(({ label, href }) => (
        <a key={label} className="block !min-h-[25px] max-sm:!min-h-[27px] hover:text-[#b0281c]" href={href} target="_blank" rel="noopener noreferrer">
          <p className="leading-[normal] m-0">{label}</p>
        </a>
      ))}
    </div>
  );
}
