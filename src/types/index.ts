export interface Product {
  id: number
  name: string
  category: string
  description: string
  image: string
  price: string
  tags: string[]
}

export interface NewsItem {
  id: number
  title: string
  summary: string
  content: string
  image: string
  date: string
  category: string
  views: number
}

export interface MessageForm {
  name: string
  phone: string
  email: string
  company: string
  subject: string
  content: string
}

export interface FormErrors {
  name?: string
  phone?: string
  email?: string
  subject?: string
  content?: string
}
