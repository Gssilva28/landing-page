import { useState } from 'react'
import ShareButtons from './ShareButtons'

function Registration({ t, onRegistered }) {
  const [form, setForm] = useState({ name: '', email: '', company: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'name'
    if (!form.email.trim()) {
      newErrors.email = 'emailEmpty'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'emailInvalid'
    }
    if (!form.company.trim()) newErrors.company = 'company'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
      onRegistered()
    }
  }

  return (
    <section id="registration" className="section section-dark reveal">
      <div className="container narrow">
        <h2>{t.title}</h2>
        {submitted ? (
          <div className="success">{t.success}</div>
        ) : (
          <form className="form" onSubmit={handleSubmit} noValidate>
            <label>
              {t.name}
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error">{t.errors[errors.name]}</span>}
            </label>
            <label>
              {t.email}
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error">{t.errors[errors.email]}</span>}
            </label>
            <label>
              {t.company}
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
              />
              {errors.company && (
                <span className="error">{t.errors[errors.company]}</span>
              )}
            </label>
            <button type="submit" className="btn">
              {t.button}
            </button>
          </form>
        )}
        <ShareButtons t={t.share} />
      </div>
    </section>
  )
}

export default Registration
