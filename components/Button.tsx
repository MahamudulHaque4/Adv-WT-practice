type ButtonProps = {
  text: string;
};

export default function Button({ text }: ButtonProps) {
  return (
    <button className="button" type="submit">
      {text}
    </button>
  );
}