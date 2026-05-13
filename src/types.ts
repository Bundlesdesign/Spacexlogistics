export interface Vehicle {
  id: string;
  name: string;
  description: string;
  image: string;
  stock: number;
  specs: {
    range: string;
    feature: string;
    finish: string;
  };
}

export interface FulfillmentFormData {
  fullName: string;
  gender: string;
  dob: string;
  nationality: string;
  occupation: string;
  address: string;
  city: string;
  zipCode: string;
  airport: string;
  email: string;
  phone: string;
  selectedModel: string;
  contactedByAgent: string;
  agentName: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'sale' | 'success';
}

export interface Comment {
  id: string;
  user: string;
  handle: string;
  text: string;
  timestamp: string;
  verified: boolean;
}
