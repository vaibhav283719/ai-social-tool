"use client";

import { useState } from "react";
import { Input } from "./input";
import { Button } from "./button";
import { LoadingSpinner } from "./loading-spinner";

interface ToolInputField {
  name: string;
  label: string;
  type: "text" | "number" | "textarea" | "url" | "email";
  required?: boolean;
  placeholder?: string;
  description?: string;
}

interface ToolExecutionFormProps {
  fields: ToolInputField[];
  creditsRequired: number;
  creditsBalance: number;
  onExecute: (data: Record<string, string | number>) => Promise<void>;
}

export function ToolExecutionForm({
  fields,
  creditsRequired,
  creditsBalance,
  onExecute,
}: ToolExecutionFormProps) {
  const [formData, setFormData] = useState<Record<string, string | number>>({});
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const canExecute = creditsBalance >= creditsRequired;

  const handleChange = (name: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    fields.forEach((field) => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await onExecute(formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Credits Balance Info */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900 dark:bg-yellow-950">
        <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
          Credits Balance: <span className="font-bold">{creditsBalance}</span> | Required:{" "}
          <span className="font-bold">{creditsRequired}</span>
        </p>
        {!canExecute && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">
            Insufficient credits. Please buy more credits to execute this tool.
          </p>
        )}
      </div>

      {/* Input Fields */}
      {fields.map((field) => (
        <div key={field.name}>
          {field.type === "textarea" ? (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                {field.label}
                {field.required && <span className="text-red-600">*</span>}
              </label>
              <textarea
                value={formData[field.name] || ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                rows={4}
                className={`w-full rounded-lg border-2 bg-white px-3 py-2 text-gray-900 dark:bg-gray-900 dark:text-gray-100 ${
                  errors[field.name]
                    ? "border-red-500"
                    : "border-gray-300 dark:border-gray-700"
                }`}
              />
              {errors[field.name] && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[field.name]}</p>
              )}
              {field.description && (
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{field.description}</p>
              )}
            </div>
          ) : (
            <Input
              name={field.name}
              label={field.label}
              type={field.type}
              value={formData[field.name] || ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              error={errors[field.name]}
              helperText={field.description}
            />
          )}
        </div>
      ))}

      {/* Submit Button */}
      <Button
        type="submit"
        fullWidth
        disabled={loading || !canExecute}
        loading={loading}
        variant={canExecute ? "primary" : "outline"}
      >
        {loading ? "Executing..." : `Execute Tool (${creditsRequired} credits)`}
      </Button>
    </form>
  );
}
