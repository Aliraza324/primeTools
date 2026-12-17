// Section title with an optional intro line.
const Heading = ({ as: Tag = 'h2', title, children, className = '' }) => (
  <div className={className}>
    <Tag
      className={`font-bold tracking-tight text-balance ${
        Tag === 'h1'
          ? 'text-4xl leading-[1.08] md:text-5xl'
          : 'text-3xl leading-[1.12] md:text-[2.6rem]'
      }`}
    >
      {title}
    </Tag>
    {children && (
      <p className="mt-4 max-w-[58ch] text-base leading-relaxed opacity-80 md:text-lg">{children}</p>
    )}
  </div>
)

export default Heading
