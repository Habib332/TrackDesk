import { useState } from 'react'
import type { ChangeEvent, SubmitEvent } from 'react'
import { ApiError, createRequest } from '../services/api'
import { CATEGORY_LABELS } from '../types/request'
import type { Category, NewServiceRequest, ServiceRequest } from '../types/request'
import DotArrow from './DotArrow'

type Field = keyof NewServiceRequest
type FormValues = Record<Field, string>
type FormErrors = Partial<Record<Field, string>>

const EMPTY: FormValues = {
  title: '',
  description: '',
  category: '',
  submitted_by: '',
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.title.trim()) errors.title = 'Enter a title.'
  if (!values.description.trim()) errors.description = 'Enter a description.'
  if (!values.category) errors.category = 'Choose a category.'
  if (!values.submitted_by.trim()) errors.submitted_by = 'Enter your name.'
  return errors
}

function RequestForm({ onCreated }: { onCreated: (request: ServiceRequest) => void }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    try {
      const created = await createRequest({
        title: values.title.trim(),
        description: values.description.trim(),
        category: values.category as Category,
        submitted_by: values.submitted_by.trim(),
      })
      onCreated(created)
    } catch (error) {
      if (error instanceof ApiError && error.status === 400) {
        // Django sends { field: [messages] }
        const fromServer: FormErrors = {}
        for (const field of Object.keys(EMPTY) as Field[]) {
          if (error.details[field]) fromServer[field] = error.details[field].join(' ')
        }
        setErrors(fromServer)
        setFormError('The server rejected the request. Check the fields and try again.')
      } else {
        setFormError('Could not submit the request. Please try again.')
      }
      setSubmitting(false)
    }
  }

  // Shared attributes that connect each control to its error message.
  function fieldProps(name: Field) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    }
  }

  function errorText(name: Field) {
    return (
      errors[name] && (
        <p className="field-error" id={`${name}-error`}>
          {errors[name]}
        </p>
      )
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {formError && (
        <p className="alert alert-error" role="alert">
          {formError}
        </p>
      )}

      <div className="field">
        <label htmlFor="title">Title</label>
        <input type="text" maxLength={200} {...fieldProps('title')} />
        {errorText('title')}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea rows={5} {...fieldProps('description')} />
        {errorText('description')}
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select {...fieldProps('category')}>
          <option value="" disabled>
            Select a category
          </option>
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errorText('category')}
      </div>

      <div className="field">
        <label htmlFor="submitted_by">Submitted by</label>
        <input type="text" maxLength={100} {...fieldProps('submitted_by')} />
        {errorText('submitted_by')}
      </div>

      <button type="submit" className="btn btn-dark" disabled={submitting}>
        <DotArrow />
        {submitting ? 'Submitting...' : 'Submit request'}
      </button>
    </form>
  )
}

export default RequestForm