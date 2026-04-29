'use client';

interface CustomerData {
  company: string;
  rfc: string;
  email: string;
  phone: string;
}

interface CustomerFormProps {
  data: CustomerData;
  onChange: (data: CustomerData) => void;
}

export function CustomerForm({ data, onChange }: CustomerFormProps) {
  const updateField = (field: keyof CustomerData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Empresa */}
      <div className="col-span-2">
        <label className="block text-sm font-medium mb-2">
          Nombre de empresa / Razón social
        </label>
        <input
          type="text"
          value={data.company}
          onChange={(e) => updateField('company', e.target.value)}
          placeholder="Mi Empresa S.A. de C.V."
          className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      {/* RFC */}
      <div>
        <label className="block text-sm font-medium mb-2">
          RFC <span className="text-muted font-normal">(opcional)</span>
        </label>
        <input
          type="text"
          value={data.rfc}
          onChange={(e) => updateField('rfc', e.target.value.toUpperCase())}
          placeholder="XAXX010101000"
          maxLength={13}
          className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent uppercase"
        />
      </div>

      {/* Teléfono */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Teléfono
        </label>
        <input
          type="tel"
          value={data.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          placeholder="55 1234 5678"
          className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      {/* Email */}
      <div className="col-span-2">
        <label className="block text-sm font-medium mb-2">
          Correo electrónico <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="contacto@miempresa.com"
          required
          className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <p className="text-xs text-muted mt-1">
          Enviaremos la confirmación de tu orden a este correo.
        </p>
      </div>
    </div>
  );
}

