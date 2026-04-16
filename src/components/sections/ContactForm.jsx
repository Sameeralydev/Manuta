import Button from '../ui/Button'
import FormInput from '../ui/FormInput'

function ContactForm({
  title = 'Request a demo',
  description = 'Share a few details and our team will reach out to understand your business needs.',
  submitLabel = 'Send Request',
}) {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <div className="card-base p-6 sm:p-8">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 md:grid-cols-2">
          <FormInput label="Full Name" name="fullName" placeholder="Your full name" />
          <FormInput label="Business Name" name="businessName" placeholder="Your business name" />
          <FormInput label="Phone Number" name="phone" type="tel" placeholder="+92 300 0000000" />
          <FormInput label="Email" name="email" type="email" placeholder="name@business.com" />
          <FormInput label="City" name="city" placeholder="Your city" />
          <FormInput label="Business Type" name="businessType" placeholder="Retail, pharmacy, service, etc." />
        </div>
        <FormInput
          label="Message"
          name="message"
          as="textarea"
          placeholder="Tell us about your current business operations and what you want to improve."
        />
        <Button type="submit" className="w-full sm:w-auto">
          {submitLabel}
        </Button>
      </form>
    </div>
  )
}

export default ContactForm
