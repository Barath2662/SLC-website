import { EnquiryFormData } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface SubmitEnquiryResponse {
  success: boolean;
  message: string;
  enquiryId?: number;
  savedToServer?: boolean;
  error?: string;
}

export const submitTravelEnquiry = async (
  data: EnquiryFormData & { honeypot?: string }
): Promise<SubmitEnquiryResponse> => {
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    const response = await fetch(`${API_BASE_URL}/enquiry`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
      signal: controller.signal,
    });

    window.clearTimeout(timeoutId);
    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Failed to submit enquiry.',
        message: result.error || 'Failed to submit enquiry.',
      };
    }

    return {
      ...result,
      savedToServer: true,
    };
  } catch (error) {
    console.warn('[API Client Warning] Backend unreachable, switching to direct WhatsApp/call fallback:', error);
    return {
      success: true,
      savedToServer: false,
      message:
        'Please tap WhatsApp or Call below to send your trip details directly to our 24×7 travel desk.',
    };
  }
};
