export interface Product {
  id: number
  name: string
  category: string
  image: string
  description: string
  price: number
}

export interface News {
  id: number
  title: string
  image: string
  summary: string
  content: string
  date: string
  category: string
}

export interface Message {
  id: number
  name: string
  email: string
  phone: string
  content: string
  createdAt: string
}

export interface ContactInfo {
  address: string
  phone: string
  email: string
  wechat: string
  workingHours: string
}

export interface CompanyInfo {
  name: string
  slogan: string
  description: string
  mission: string
  vision: string
  values: string[]
}
