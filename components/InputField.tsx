type InputFieldProps = {
  label: string;
  type: string;
  placeholder: string;
  register: any;
  error?: string;
};

export default function InputField({
  label,
  type,
  placeholder,
  register,
  error,
}: InputFieldProps) {
  return (
    <div className="input-group">
      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        {...register}
      />

      {error && <p className="error">{error}</p>}
    </div>
  );
}