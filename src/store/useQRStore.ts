import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Options } from "qr-code-styling";

export type ContentType =
  | "url"
  | "text"
  | "email"
  | "phone"
  | "sms"
  | "whatsapp"
  | "wifi"
  | "vcard"
  | "upi"
  | "social";

export interface QRContentData {
  url?: string;
  text?: string;
  email?: { address: string; subject: string; message: string };
  phone?: string;
  sms?: { phone: string; message: string };
  whatsapp?: { phone: string; message: string };
  wifi?: { ssid: string; password?: string; encryption: "WPA" | "WEP" | "nopass"; hidden: boolean };
  vcard?: {
    firstName: string;
    lastName: string;
    organization: string;
    title: string;
    phone: string;
    email: string;
    url: string;
    address: string;
  };
  upi?: { id: string; name: string; amount?: string; note?: string };
  social?: {
    instagram: string;
    linkedin: string;
    github: string;
    twitter: string;
    youtube: string;
    portfolio: string;
  };
}

export type FrameStyle = "none" | "bottom-label" | "top-label" | "tooltip";

export interface FrameSettings {
  style: FrameStyle;
  text: string;
  textColor: string;
  backgroundColor: string;
}

export interface QRState {
  // Content
  contentType: ContentType;
  contentData: QRContentData;
  qrDataString: string; // The computed string to be embedded in the QR

  // Style Settings mapped to qr-code-styling Options
  designOptions: Options;
  
  // Custom wrappers
  frame: FrameSettings;
  
  // Actions
  setContentType: (type: ContentType) => void;
  setContentData: (data: Partial<QRContentData>) => void;
  setQRDataString: (str: string) => void;
  
  setDesignOptions: (options: Partial<Options>) => void;
  setFrame: (frame: Partial<FrameSettings>) => void;
  
  resetDesign: () => void;
  loadPreset: (presetOptions: Options, frameSettings?: FrameSettings) => void;
}

const defaultDesignOptions: Options = {
  width: 1024,
  height: 1024,
  margin: 10,
  data: "https://example.com",
  qrOptions: {
    typeNumber: 0,
    mode: "Byte",
    errorCorrectionLevel: "Q",
  },
  imageOptions: {
    hideBackgroundDots: true,
    imageSize: 0.4,
    margin: 10,
    crossOrigin: "anonymous",
  },
  dotsOptions: {
    type: "rounded",
    color: "#000000",
  },
  backgroundOptions: {
    color: "#ffffff",
  },
  cornersSquareOptions: {
    type: "extra-rounded",
    color: "#000000",
  },
  cornersDotOptions: {
    type: "dot",
    color: "#000000",
  },
};

const defaultFrame: FrameSettings = {
  style: "none",
  text: "SCAN ME",
  textColor: "#ffffff",
  backgroundColor: "#000000",
};

export const useQRStore = create<QRState>()(
  persist(
    (set, get) => ({
      contentType: "url",
      contentData: { url: "https://example.com" },
      qrDataString: "https://example.com",
      
      designOptions: defaultDesignOptions,
      frame: defaultFrame,
      
      setContentType: (type) => set({ contentType: type }),
      
      setContentData: (data) => set((state) => ({ 
        contentData: { ...state.contentData, ...data } 
      })),
      
      setQRDataString: (str) => set((state) => ({ 
        qrDataString: str,
        designOptions: { ...state.designOptions, data: str }
      })),
      
      setDesignOptions: (options) => set((state) => ({
        designOptions: { ...state.designOptions, ...options }
      })),
      
      setFrame: (frame) => set((state) => ({
        frame: { ...state.frame, ...frame }
      })),
      
      resetDesign: () => set((state) => ({
        designOptions: { ...defaultDesignOptions, data: state.qrDataString },
        frame: defaultFrame
      })),
      
      loadPreset: (presetOptions, frameSettings) => set((state) => ({
        designOptions: { ...defaultDesignOptions, ...presetOptions, data: state.qrDataString },
        ...(frameSettings && { frame: frameSettings })
      })),
    }),
    {
      name: "qr-code-premium-storage",
      partialize: (state) => ({ 
        designOptions: state.designOptions,
        frame: state.frame,
        contentType: state.contentType,
        contentData: state.contentData
      }), // Save user preferences
    }
  )
);
