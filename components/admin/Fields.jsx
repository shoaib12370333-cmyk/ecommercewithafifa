export default function Fields({ fields, values = {} }) {
  return fields.map((field) => {
    const props = {
      name: field.name,
      defaultValue: values[field.name] || "",
      required: field.required,
      placeholder: field.placeholder,
    };
    return (
      <label key={field.name} className="a-field">
        {field.label}
        {field.required ? " *" : ""}
        {field.type === "textarea" ? (
          <textarea rows={field.rows || 4} {...props} />
        ) : (
          <input type={field.type || "text"} {...props} />
        )}
      </label>
    );
  });
}
