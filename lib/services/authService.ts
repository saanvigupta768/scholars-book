// MOCK: Authentication Service for Phase 1 Frontend Preview
// Simulates Phone OTP flows, Email login, and token generation in memory

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  otpSent?: boolean;
  demoOtpCode?: string;
}

export interface SendOtpParams {
  phone: string;
}

export interface VerifyOtpParams {
  phone: string;
  otp: string;
}

export interface EmailLoginParams {
  email: string;
  password?: string;
}

export const authService = {
  // MOCK: Request 6-digit OTP to mobile phone
  async sendOtp({ phone }: SendOtpParams): Promise<AuthResponse> {
    // Artificial latency
    await new Promise((resolve) => setTimeout(resolve, 600));

    if (!phone || phone.length < 10) {
      return {
        success: false,
        message: "Please enter a valid 10-digit Indian mobile number.",
      };
    }

    // MOCK: Demo OTP is always 123456
    return {
      success: true,
      message: "One-Time Password sent to your phone number.",
      otpSent: true,
      demoOtpCode: "123456",
    };
  },

  // MOCK: Verify OTP
  async verifyOtp({ phone, otp }: VerifyOtpParams): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    // In demo mode, accept "123456" or any 6 digits for testing
    if (otp === "123456" || otp.length === 6) {
      return {
        success: true,
        message: "Mobile phone verified successfully.",
        token: `mock_jwt_token_${Date.now()}_${phone.slice(-4)}`,
      };
    }

    return {
      success: false,
      message: "Invalid OTP code. Please enter 123456 for demo verification.",
    };
  },

  // MOCK: Login with Email & Password
  async loginWithEmail({ email }: EmailLoginParams): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    if (!email || !email.includes("@")) {
      return {
        success: false,
        message: "Please enter a valid email address.",
      };
    }

    return {
      success: true,
      message: "Authenticated successfully in mock session.",
      token: `mock_jwt_email_${Date.now()}`,
    };
  },
};
