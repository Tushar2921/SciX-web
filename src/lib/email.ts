import nodemailer from 'nodemailer'

const emailProvider = process.env.EMAIL_PROVIDER || 'resend'
const emailFrom = process.env.EMAIL_FROM || (
  emailProvider === 'gmail'
    ? process.env.GMAIL_USER
    : 'noreply@scixsolutions.com'
)

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]!)
}

let transporter: nodemailer.Transporter | null = null

function getTransporter() {
  if (transporter) return transporter

  if (emailProvider === 'gmail') {
    const gmailUser = process.env.GMAIL_USER
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD
    if (!gmailUser || !gmailAppPassword) return null

    transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword.replace(/\s/g, ''),
      },
    })
    return transporter
  }

  const resendApiKey = process.env.RESEND_API_KEY
  if (resendApiKey) {
    transporter = nodemailer.createTransport({
      host: 'smtp.resend.com',
      port: 465,
      secure: true,
      auth: {
        user: 'resend',
        pass: resendApiKey,
      },
    })
  }
  return transporter
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string | string[]
  subject: string
  html: string
  text?: string
}) {
  const tx = getTransporter()

  if (!tx) {
    console.warn('Email transporter not configured. Skipping email send.')
    return { success: false, error: 'Email not configured' }
  }

  try {
    const info = await tx.sendMail({
      from: `SciX Solutions <${emailFrom}>`,
      to: Array.isArray(to) ? to.join(', ') : to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ''),
    })
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Failed to send email:', error)
    return { success: false, error: (error as Error).message }
  }
}

export function bookingConfirmationEmail({
  userName,
  serviceType,
  date,
  timeSlot,
  bookingId,
}: {
  userName: string
  serviceType: string
  date: string
  timeSlot: string
  bookingId: string
}) {
  userName = escapeHtml(userName)
  date = escapeHtml(date)
  timeSlot = escapeHtml(timeSlot)
  const serviceLabels: Record<string, string> = {
    EXPERIMENTAL_DESIGN: 'Experimental Design & Protocol Setup',
    MOLECULAR_BIOLOGY: 'Molecular Biology & Genetics Assays',
    SEQUENCING_ANALYSIS: 'Sequencing Coordination & Analysis',
    BIOINFORMATICS: 'Bioinformatics & Pipelines',
    ACADEMIC_RESEARCH: 'Academic Research & Dissertation Support',
    SCIENTIFIC_WRITING: 'Scientific Writing & Publication',
    DIAGNOSTIC_OPTIMIZATION: 'Diagnostic Assay Optimization',
    GRANT_STRUCTURING: 'Grant Technical Structuring',
  }

  return {
    subject: `Booking Request Received - ${serviceLabels[serviceType] || serviceType} | SciX Solutions`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">SciX Solutions</h1>
            <p style="color: #bae6fd; margin: 8px 0 0; font-size: 14px;">Precision EveryTime</p>
          </div>
          <div style="background: white; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
            <h2 style="color: #0f172a; margin-top: 0;">Booking Request Received</h2>
            <p>Dear ${userName},</p>
            <p>We received your consultation request. Our team will confirm the appointment with you. Here are the details:</p>
            <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Service</td>
                  <td style="padding: 8px 0; color: #1e293b;">${serviceLabels[serviceType] || serviceType}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Date</td>
                  <td style="padding: 8px 0; color: #1e293b;">${date}</td>
                </tr>
                ${timeSlot && timeSlot !== 'To be arranged' ? `<tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Time</td>
                  <td style="padding: 8px 0; color: #1e293b;">${timeSlot}</td>
                </tr>` : ''}
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Booking ID</td>
                  <td style="padding: 8px 0; color: #1e293b; font-family: monospace;">${bookingId}</td>
                </tr>
              </table>
            </div>
            <p>Our scientific consultant will reach out to you prior to the session to prepare for a productive discussion.</p>
            <p>If you need to reschedule or cancel, please contact us at <a href="mailto:scixsolutions@gmail.com" style="color: #0ea5e9;">scixsolutions@gmail.com</a> at least 24 hours in advance.</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">
            <p style="font-size: 12px; color: #64748b; margin: 0;">
              SciX Solutions | Where Science Meets Clarity<br>
              Integrated Wet-to-Dry Lab Research & Scientific Publishing
            </p>
          </div>
        </body>
      </html>
    `,
  }
}

export function bookingNotificationEmail({
  userName,
  userEmail,
  serviceType,
  date,
  timeSlot,
  bookingId,
  notes,
}: {
  userName: string
  userEmail: string
  serviceType: string
  date: string
  timeSlot: string
  bookingId: string
  notes?: string
}) {
  userName = escapeHtml(userName)
  userEmail = escapeHtml(userEmail)
  date = escapeHtml(date)
  timeSlot = escapeHtml(timeSlot)
  notes = notes ? escapeHtml(notes) : undefined
  const serviceLabels: Record<string, string> = {
    EXPERIMENTAL_DESIGN: 'Experimental Design & Protocol Setup',
    MOLECULAR_BIOLOGY: 'Molecular Biology & Genetics Assays',
    SEQUENCING_ANALYSIS: 'Sequencing Coordination & Analysis',
    BIOINFORMATICS: 'Bioinformatics & Pipelines',
    ACADEMIC_RESEARCH: 'Academic Research & Dissertation Support',
    SCIENTIFIC_WRITING: 'Scientific Writing & Publication',
    DIAGNOSTIC_OPTIMIZATION: 'Diagnostic Assay Optimization',
    GRANT_STRUCTURING: 'Grant Technical Structuring',
  }

  return {
    subject: `New Booking: ${serviceLabels[serviceType] || serviceType} - ${userName}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">SciX Solutions</h1>
            <p style="color: #bae6fd; margin: 8px 0 0; font-size: 14px;">New Booking Notification</p>
          </div>
          <div style="background: white; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
            <h2 style="color: #0f172a; margin-top: 0;">New Consultation Booking</h2>
            <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Client</td>
                  <td style="padding: 8px 0; color: #1e293b;">${userName} (${userEmail})</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Service</td>
                  <td style="padding: 8px 0; color: #1e293b;">${serviceLabels[serviceType] || serviceType}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Date</td>
                  <td style="padding: 8px 0; color: #1e293b;">${date}</td>
                </tr>
                ${timeSlot && timeSlot !== 'To be arranged' ? `<tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Time</td>
                  <td style="padding: 8px 0; color: #1e293b;">${timeSlot}</td>
                </tr>` : ''}
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Booking ID</td>
                  <td style="padding: 8px 0; color: #1e293b; font-family: monospace;">${bookingId}</td>
                </tr>
                ${notes ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569; vertical-align: top;">Notes</td>
                  <td style="padding: 8px 0; color: #1e293b;">${notes}</td>
                </tr>
                ` : ''}
              </table>
            </div>
            <p>Please prepare for this consultation and reach out to the client if needed.</p>
          </div>
        </body>
      </html>
    `,
  }
}

export function bookingStatusUpdateEmail({
  userName,
  serviceType,
  date,
  timeSlot,
  bookingId,
  status,
}: {
  userName: string
  serviceType: string
  date: string
  timeSlot: string
  bookingId: string
  status: 'CONFIRMED' | 'CANCELLED'
}) {
  const serviceLabels: Record<string, string> = {
    EXPERIMENTAL_DESIGN: 'Experimental Design & Protocol Setup',
    MOLECULAR_BIOLOGY: 'Molecular Biology & Genetics Assays',
    SEQUENCING_ANALYSIS: 'Sequencing Coordination & Analysis',
    BIOINFORMATICS: 'Bioinformatics & Pipelines',
    ACADEMIC_RESEARCH: 'Academic Research & Dissertation Support',
    SCIENTIFIC_WRITING: 'Scientific Writing & Publication',
    DIAGNOSTIC_OPTIMIZATION: 'Diagnostic Assay Optimization',
    GRANT_STRUCTURING: 'Grant Technical Structuring',
  }
  const safeName = escapeHtml(userName)
  const safeService = escapeHtml(serviceLabels[serviceType] || serviceType)
  const safeDate = escapeHtml(date)
  const safeTime = escapeHtml(timeSlot)
  const safeBookingId = escapeHtml(bookingId)
  const isConfirmed = status === 'CONFIRMED'
  const statusLabel = isConfirmed ? 'confirmed' : 'cancelled'
  const heading = isConfirmed ? 'Consultation Confirmed' : 'Consultation Cancelled'
  const detail = isConfirmed
    ? 'Your consultation request has been confirmed. We look forward to speaking with you.'
    : 'Your consultation request has been cancelled. Please contact us if you have questions or would like to request another date.'

  return {
    subject: `${heading} | SciX Solutions`,
    html: `
      <!DOCTYPE html>
      <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #0e7490; padding: 24px; color: white; border-radius: 10px 10px 0 0;">
            <h1 style="margin: 0;">SciX Solutions</h1>
          </div>
          <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: 0; border-radius: 0 0 10px 10px;">
            <h2>${heading}</h2>
            <p>Dear ${safeName},</p>
            <p>${detail}</p>
            <p><strong>Service:</strong> ${safeService}<br>
              <strong>Date:</strong> ${safeDate}<br>
              <strong>Time:</strong> ${safeTime}<br>
              <strong>Booking ID:</strong> ${safeBookingId}<br>
              <strong>Status:</strong> ${statusLabel}</p>
            <p>If you need help, contact <a href="mailto:scixsolutions@gmail.com">scixsolutions@gmail.com</a>.</p>
          </div>
        </body>
      </html>
    `,
    text: `${heading}\n\nDear ${userName},\n\n${detail}\n\nService: ${serviceLabels[serviceType] || serviceType}\nDate: ${date}\nTime: ${timeSlot}\nBooking ID: ${bookingId}\nStatus: ${statusLabel}\n\nContact scixsolutions@gmail.com for help.`,
  }
}

export function inquiryConfirmationEmail({
  userName,
  subject,
  inquiryId,
}: {
  userName: string
  subject: string
  inquiryId: string
}) {
  userName = escapeHtml(userName)
  subject = escapeHtml(subject)
  return {
    subject: `Inquiry Received: ${subject} | SciX Solutions`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">SciX Solutions</h1>
            <p style="color: #bae6fd; margin: 8px 0 0; font-size: 14px;">Precision EveryTime</p>
          </div>
          <div style="background: white; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
            <h2 style="color: #0f172a; margin-top: 0;">Inquiry Received</h2>
            <p>Dear ${userName},</p>
            <p>We have received your inquiry and our team will review it shortly.</p>
            <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <p style="margin: 0; font-weight: 600; color: #475569;">Subject:</p>
              <p style="margin: 8px 0 0; color: #1e293b;">${subject}</p>
              <p style="margin: 12px 0 0; font-weight: 600; color: #475569;">Reference ID:</p>
              <p style="margin: 8px 0 0; color: #1e293b; font-family: monospace;">${inquiryId}</p>
            </div>
            <p>You can track the status of your inquiry in your client portal.</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">
            <p style="font-size: 12px; color: #64748b; margin: 0;">
              SciX Solutions | Where Science Meets Clarity
            </p>
          </div>
        </body>
      </html>
    `,
  }
}

export function inquiryNotificationEmail({
  userName,
  userEmail,
  type,
  subject,
  message,
  inquiryId,
}: {
  userName: string
  userEmail: string
  type: string
  subject: string
  message: string
  inquiryId: string
}) {
  userName = escapeHtml(userName)
  userEmail = escapeHtml(userEmail)
  const serviceLabels: Record<string, string> = {
    EXPERIMENTAL_DESIGN: 'Experimental Design & Protocol Setup',
    MOLECULAR_BIOLOGY: 'Molecular Biology & Genetics Assays',
    SEQUENCING_ANALYSIS: 'Sequencing Coordination & Analysis',
    BIOINFORMATICS: 'Bioinformatics & Pipelines',
    ACADEMIC_RESEARCH: 'Academic Research & Dissertation Support',
    SCIENTIFIC_WRITING: 'Scientific Writing & Publication',
    DIAGNOSTIC_OPTIMIZATION: 'Diagnostic Assay Optimization',
    GRANT_STRUCTURING: 'Grant Technical Structuring',
  }
  const serviceLabel = escapeHtml(serviceLabels[type] || type)
  subject = escapeHtml(subject)
  message = escapeHtml(message)
  return {
    subject: `New Inquiry: ${subject} (${serviceLabel})`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">SciX Solutions</h1>
            <p style="color: #bae6fd; margin: 8px 0 0; font-size: 14px;">New Inquiry Notification</p>
          </div>
          <div style="background: white; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
            <h2 style="color: #0f172a; margin-top: 0;">New Client Inquiry</h2>
            <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Client</td>
                  <td style="padding: 8px 0; color: #1e293b;">${userName} (${userEmail})</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Type</td>
                  <td style="padding: 8px 0; color: #1e293b;">${serviceLabel}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Subject</td>
                  <td style="padding: 8px 0; color: #1e293b;">${subject}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569; vertical-align: top;">Message</td>
                  <td style="padding: 8px 0; color: #1e293b; white-space: pre-wrap;">${message}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; color: #475569;">Reference ID</td>
                  <td style="padding: 8px 0; color: #1e293b; font-family: monospace;">${inquiryId}</td>
                </tr>
              </table>
            </div>
            <p>Please review and respond to this inquiry via the admin dashboard.</p>
          </div>
        </body>
      </html>
    `,
  }
}

export function inquiryReplyEmail({
  userName,
  subject,
  replyMessage,
  inquiryId,
}: {
  userName: string
  subject: string
  replyMessage: string
  inquiryId: string
}) {
  userName = escapeHtml(userName)
  subject = escapeHtml(subject)
  replyMessage = escapeHtml(replyMessage)
  return {
    subject: `Update on your inquiry: ${subject} | SciX Solutions`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">SciX Solutions</h1>
            <p style="color: #bae6fd; margin: 8px 0 0; font-size: 14px;">Precision EveryTime</p>
          </div>
          <div style="background: white; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
            <h2 style="color: #0f172a; margin-top: 0;">Update on Your Inquiry</h2>
            <p>Dear ${userName},</p>
            <p>We have an update on your inquiry "<strong>${subject}</strong>" (Reference: <code>${inquiryId}</code>):</p>
            <div style="background: #f8fafc; border-left: 4px solid #0ea5e9; padding: 20px; margin: 20px 0; border-radius: 0 8px 8px 0;">
              <p style="margin: 0; white-space: pre-wrap; color: #1e293b;">${replyMessage}</p>
            </div>
            <p>You can view the full conversation in your <a href="${process.env.NEXTAUTH_URL}/portal" style="color: #0ea5e9;">client portal</a>.</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">
            <p style="font-size: 12px; color: #64748b; margin: 0;">
              SciX Solutions | Where Science Meets Clarity
            </p>
          </div>
        </body>
      </html>
    `,
  }
}
