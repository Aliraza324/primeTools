// Section title with an optional intro line.
const Heading = ({ as: Tag = 'h2', title, children, className = '' }) => (
  <div className={className}>
    <Tag
      className={`font-bold tracking-tight text-balance ${
        Tag === 'h1'
          ? 'text-[1.75rem] leading-[1.12] sm:text-4xl md:text-5xl'
          : 'text-2xl leading-[1.15] sm:text-3xl md:text-[2.6rem]'
      }`}
    >
      {title}
    </Tag>
    {children && (
      <p className="mt-2.5 max-w-[58ch] text-[15px] sm:mt-4 sm:text-base leading-relaxed opacity-80 md:text-lg">{children}</p>
    )}
  </div>
)

export default Heading
