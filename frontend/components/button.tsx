export default function Button({
  textColor = "text-white",
  bgColor = "bg-indigo-500 hover:bg-indigo-600",
  className,
  children,
}: {
  textColor?: string;
  bgColor?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 
        border rounded-md h-9 px-4 py-2
        text-sm font-medium
        ${bgColor} ${textColor} ${className}
        `}
      type="submit"
    >
      {children}
    </button>
  );
}
