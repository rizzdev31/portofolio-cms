'use client'

import React from 'react'
import { useField, FieldLabel } from '@payloadcms/ui'
import type { TextFieldClientComponent } from 'payload'

// Pemilih warna (swatch) untuk panel admin: kotak warna visual + input hex.
// Kosong = pakai warna bawaan/preset.
const ColorField: TextFieldClientComponent = ({ field, path }) => {
  const { value, setValue } = useField<string>({ path: path ?? field?.name ?? '' })
  const label = typeof field?.label === 'string' ? field.label : field?.name
  const desc =
    field?.admin && typeof field.admin.description === 'string' ? field.admin.description : undefined
  const current = /^#[0-9a-fA-F]{6}$/.test(value || '') ? (value as string) : '#ffffff'

  return (
    <div className="field-type text" style={{ marginBottom: '1.25rem' }}>
      <FieldLabel label={label} path={path} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <input
          type="color"
          value={current}
          onChange={(e) => setValue(e.target.value)}
          aria-label={`Pilih warna ${label ?? ''}`}
          style={{
            width: 46, height: 38, padding: 0, border: '1px solid var(--theme-elevation-150)',
            borderRadius: 6, background: 'none', cursor: 'pointer', flexShrink: 0,
          }}
        />
        <input
          type="text"
          value={value || ''}
          onChange={(e) => setValue(e.target.value)}
          placeholder="#RRGGBB (kosong = bawaan)"
          spellCheck={false}
          style={{
            flex: 1, height: 38, padding: '0 10px', borderRadius: 6,
            border: '1px solid var(--theme-elevation-150)', background: 'var(--theme-input-bg)',
            color: 'var(--theme-elevation-800)', fontFamily: 'monospace',
          }}
        />
        {value ? (
          <button
            type="button"
            onClick={() => setValue('')}
            style={{
              height: 38, padding: '0 10px', borderRadius: 6, cursor: 'pointer',
              border: '1px solid var(--theme-elevation-150)', background: 'var(--theme-elevation-50)',
              color: 'var(--theme-elevation-700)', fontSize: 12,
            }}
          >
            Reset
          </button>
        ) : null}
      </div>
      {desc ? (
        <div className="field-description" style={{ marginTop: 6, fontSize: 12, opacity: 0.75 }}>
          {desc}
        </div>
      ) : null}
    </div>
  )
}

export default ColorField
