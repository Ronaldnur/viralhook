import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function FormInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  name,
  required = false,
  disabled = false,
  icon: Icon,
  error,
  rightAction,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === 'password';
  const inputType = isPasswordType ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="space-y-2 text-left">
      <div className="flex items-center justify-between">
        <label
          htmlFor={name}
          className="text-xs font-bold tracking-widest text-slate-400 uppercase font-mono"
        >
          {label}
        </label>
        {rightAction && <div className="text-xs">{rightAction}</div>}
      </div>

      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Icon className="h-4 w-4" />
          </div>
        )}

        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`w-full rounded-xl bg-slate-950/90 border ${
            error
              ? 'border-rose-500/80 focus:border-rose-500'
              : 'border-slate-800 focus:border-violet-500'
          } ${Icon ? 'pl-10' : 'pl-4'} ${
            isPasswordType ? 'pr-11' : 'pr-4'
          } py-3 text-sm text-white placeholder-slate-600 shadow-inner focus:outline-none focus:ring-1 focus:ring-violet-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
        />

        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={disabled}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors focus:outline-none"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs font-medium text-rose-400 animate-fadeIn">
          {error}
        </p>
      )}
    </div>
  );
}
