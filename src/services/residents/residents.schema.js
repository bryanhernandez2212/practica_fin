import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import { ObjectIdSchema } from '@feathersjs/typebox'
import { dataValidator, queryValidator } from '../../validators.js'

// Main data model schema
export const residentsSchema = Type.Object(
  {
    _id: ObjectIdSchema(),
    name: Type.String({ minLength: 1 }),
    lastName: Type.String({ minLength: 1 }),
    institute: Type.String({ minLength: 1 }),
    gender: Type.String(), // checar validación de género
    birthday: Type.String({ format: 'date' }),
    phone: Type.String({ minLength: 10, maxLength: 10, pattern: '^[0-9]{10}$' }),
    email: Type.String({ format: 'email' }),
    photo: Type.String(),
    career: Type.Union([
      Type.Literal('Ingeniería en Sistemas Computacionales'),
      Type.Literal('Ingeniería en Tecnologías de la Información'),
      Type.Literal('Ingeniería en Informática'),
      Type.Literal('Ingeniería en Gestión Empresarial')
    ]),
    language: Type.Partial(
      Type.Object(
        {
          javaScript: Type.Boolean(),
          typescript: Type.Boolean(),
          htmlcss: Type.Boolean(),
          php: Type.Boolean(),
          python: Type.Boolean(),
          cplusplus: Type.Boolean(),
          csharp: Type.Boolean()
        },
        { additionalProperties: false }
      )
    ),
    notes: Type.String()
  },
  { $id: 'Residents', additionalProperties: false }
)

export const residentsValidator = getValidator(residentsSchema, dataValidator)
export const residentsResolver = resolve({})
export const residentsExternalResolver = resolve({})

// Schema for creating new entries
export const residentsDataSchema = Type.Pick(
  residentsSchema,
  ['name', 'lastName', 'gender', 'birthday', 'phone', 'email', 'photo', 'institute', 'career', 'language', 'notes'],
  { $id: 'ResidentsData' }
)
export const residentsDataValidator = getValidator(residentsDataSchema, dataValidator)
export const residentsDataResolver = resolve({
  birthday: async (value) => {
    const todayStr = new Date().toISOString().slice(0, 10)
    if (value > todayStr) {
      throw new Error('La fecha de nacimiento no puede ser futura')
    }
    return value
  },
  language: async (value) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value)
      } catch {
        throw new Error('language debe ser JSON válido')
      }
    }
    if (typeof value === 'object' && value !== null) {
      return value
    }
    throw new Error('language inválido')
  }
})

// Schema for updating existing entries
export const residentsPatchSchema = Type.Partial(residentsSchema, {
  $id: 'ResidentsPatch'
})
export const residentsPatchValidator = getValidator(residentsPatchSchema, dataValidator)
export const residentsPatchResolver = resolve({
  birthday: async (value) => {
    if (value === undefined) return value
    const todayStr = new Date().toISOString().slice(0, 10)
    if (value > todayStr) {
      throw new Error('La fecha de nacimiento no puede ser futura')
    }
    return value
  },
  language: async (value) => {
    if (value === undefined) return value
    if (typeof value === 'string') {
      try {
        return JSON.parse(value)
      } catch {
        throw new Error('language debe ser JSON válido')
      }
    }
    if (typeof value === 'object' && value !== null) {
      return value
    }
    throw new Error('language inválido')
  }
})

// Schema for allowed query properties
export const residentsQueryProperties = Type.Pick(residentsSchema, ['_id'])
export const residentsQuerySchema = Type.Intersect(
  [
    querySyntax(residentsQueryProperties),
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export const residentsQueryValidator = getValidator(residentsQuerySchema, queryValidator)
export const residentsQueryResolver = resolve({})