import React from "react";

type PublishedFieldProps = {
  input: {
    name: string;
    value?: unknown;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: () => void;
    onFocus: () => void;
  };
  field: { label?: string };
  defaultValue: boolean;
};

function PublishedField({ input, field, defaultValue }: PublishedFieldProps) {
  const checked = typeof input.value === "boolean" ? input.value : defaultValue;
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 8 ,marginBottom: 20}}>
      <input name={input.name} type="checkbox" checked={checked} onChange={input.onChange} onBlur={input.onBlur} onFocus={input.onFocus} />
      <span>{field.label || "Publicat"}</span>
    </label>
  );
}

export function PublishedPageField(props: Omit<PublishedFieldProps, "defaultValue">) {
  return <PublishedField {...props} defaultValue={true} />;
}

export function DraftPublishedField(props: Omit<PublishedFieldProps, "defaultValue">) {
  return <PublishedField {...props} defaultValue={false} />;
}
