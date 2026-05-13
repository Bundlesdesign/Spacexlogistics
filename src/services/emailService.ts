/// <reference types="vite/client" />
import emailjs from '@emailjs/browser';
import { FulfillmentFormData } from '../types';

/**
 * Service to handle email notifications using EmailJS.
 * The keys will be provided by the user later via environment variables.
 */
export const sendFulfillmentNotification = async (data: FulfillmentFormData, manifestId: string) => {
  const serviceId = 'service_h04vdgu';
  const templateId = 'template_2hwo09i';
  const publicKey = 'wk7Y6JIvToz7g9pii';

  try {
    const templateParams = {
      user_name: data.fullName,
      user_email: data.email,
      agent_name: data.agentName || 'None',
      manifest_id: manifestId,
      // Keeping other fields in case the template has them
      phone: data.phone,
      model: data.selectedModel,
      address: `${data.address}, ${data.city}, ${data.zipCode}`,
      port: data.airport,
      occupation: data.occupation,
      nationality: data.nationality,
      timestamp: new Date().toLocaleString(),
    };

    await emailjs.send(serviceId, templateId, templateParams, publicKey);
    console.log('Email notification sent successfully.');
  } catch (error) {
    console.error('Failed to send email notification:', error);
  }
};

/**
 * Notifies when a user opens the link.
 */
export const sendVisitNotification = async () => {
  const serviceId = 'service_h04vdgu';
  const templateId = 'template_2hwo09i'; // Using same template or a specific one if provided
  const publicKey = 'wk7Y6JIvToz7g9pii';

  try {
    await emailjs.send(serviceId, templateId, {
      timestamp: new Date().toLocaleString(),
      user_agent: navigator.userAgent,
      url: window.location.href,
    }, publicKey);
  } catch (error) {
    console.error('Visit notification failed:', error);
  }
};
