function FormInput({ label, name, type = 'text', placeholder, as = 'input', rows = 4 }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink-dark">{label}</span>
      {as === 'textarea' ? (
        <textarea name={name} rows={rows} placeholder={placeholder} className="input-base resize-none" />
      ) : (
        <input name={name} type={type} placeholder={placeholder} className="input-base" />
      )}
    </label>
  )
}

export default FormInput
