// The Indian vegetarian and non vegetarian marks: a green square with a dot, a brown square with a triangle.
export function VegMark({ non }: { non?: boolean }) {
  return non ? (
    <span role="img" aria-label="Contains meat, fish or egg" title="Non vegetarian" className="inline-grid h-[0.95rem] w-[0.95rem] shrink-0 place-items-center rounded-[2px] border-[1.5px] border-[#a5482c]">
      <svg viewBox="0 0 10 10" className="h-[0.5rem] w-[0.5rem]" aria-hidden="true">
        <path d="M5 1 L9.2 9 H0.8 Z" fill="#a5482c" />
      </svg>
    </span>
  ) : (
    <span role="img" aria-label="Vegetarian" title="Vegetarian" className="inline-grid h-[0.95rem] w-[0.95rem] shrink-0 place-items-center rounded-[2px] border-[1.5px] border-[#2f9e57]">
      <span className="h-[0.42rem] w-[0.42rem] rounded-full bg-[#2f9e57]" />
    </span>
  );
}
