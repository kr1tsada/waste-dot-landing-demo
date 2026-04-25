declare module 'pdfmake'
declare module '@yaireo/tagify/react'
declare module 'apextree'
declare module '@dnd-kit/utilities'
declare module 'datatables.net'

declare module '*.png' {
  import { StaticImageData } from 'next/image'
  const value: StaticImageData
  export default value
}

declare module '*.jpg' {
  import { StaticImageData } from 'next/image'
  const value: StaticImageData
  export default value
}

declare module '*.jpeg' {
  import { StaticImageData } from 'next/image'
  const value: StaticImageData
  export default value
}

declare module '*.svg' {
  import { StaticImageData } from 'next/image'
  const value: StaticImageData
  export default value
}

declare module '*.gif' {
  import { StaticImageData } from 'next/image'
  const value: StaticImageData
  export default value
}

declare module '*.webp' {
  import { StaticImageData } from 'next/image'
  const value: StaticImageData
  export default value
}

declare module '*.ico' {
  import { StaticImageData } from 'next/image'
  const value: StaticImageData
  export default value
}