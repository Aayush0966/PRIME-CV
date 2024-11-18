import * as React from 'react';

interface EmailTemplateProps {
  email: string;
  token: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  email,token
}) => (
  <div style={{
    backgroundColor: '#f7f7f7',
    padding: '40px 0',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }}>
    <div style={{
      background: '#ffffff',
      borderRadius: '8px',
      padding: '40px',
      maxWidth: '600px',
      margin: '0 auto',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        <h1 style={{
          color: '#1a1a1a',
          fontSize: '24px',
          margin: '0 0 10px'
        }}>Reset Your Password</h1>
        <p style={{
          color: '#666666',
          fontSize: '16px',
          lineHeight: '24px',
          margin: '0'
        }}>We received a request to reset the password for your PRIME CV account.</p>
      </div>

      <div style={{
        textAlign: 'center',
        margin: '30px 0'
      }}>
        <a 
          href={`${process.env.NEXT_PUBLIC_BASE_URL}/reset-password/${token}`}
          style={{
            backgroundColor: '#6366f1',
            color: '#ffffff',
            padding: '12px 30px',
            borderRadius: '6px',
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: '500',
            display: 'inline-block'
          }}
        >
          Reset Password
        </a>
      </div>

      <p style={{
        color: '#666666',
        fontSize: '14px',
        lineHeight: '21px',
        margin: '0',
        textAlign: 'center'
      }}>
        If you didn't request this password reset, you can safely ignore this email.
        <br />
        This link will expire in 1 hour.
      </p>
    </div>
  </div>
);
