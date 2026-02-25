// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html

import { hooks as schemaHooks } from '@feathersjs/schema'
import {
  residentsDataValidator,
  residentsPatchValidator,
  residentsQueryValidator,
  residentsResolver,
  residentsExternalResolver,
  residentsDataResolver,
  residentsPatchResolver,
  residentsQueryResolver
} from './residents.schema.js'
import { ResidentsService, getOptions } from './residents.class.js'
import { residentsPath, residentsMethods } from './residents.shared.js'
import { upload } from '../../middleware/upload.js'

export * from './residents.class.js'
export * from './residents.schema.js'

// A configure function that registers the service and its hooks via `app.configure`
export const residents = app => {
  app.use(
    residentsPath,
    upload.single('photo'),
    (req, res, next) => {
      if (req.file) {
        req.body = req.body || {}
        req.body.photo = `/uploads/${req.file.filename}`
      }
      next()
    },
    new ResidentsService(getOptions(app)),
    {
      // A list of all methods this service exposes externally
      methods: residentsMethods,
      // You can add additional custom events to be sent to clients here
      events: []
    }
  )
  // Initialize hooks
  app.service(residentsPath).hooks({
    around: {
      all: [
        schemaHooks.resolveExternal(residentsExternalResolver),
        schemaHooks.resolveResult(residentsResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(residentsQueryValidator),
        schemaHooks.resolveQuery(residentsQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.resolveData(residentsDataResolver), 
        schemaHooks.validateData(residentsDataValidator) 
      ],
      patch: [
        schemaHooks.resolveData(residentsPatchResolver),
        schemaHooks.validateData(residentsPatchValidator) 
      ],
      remove: []
    },
    after: {
      all: []
    },
    error: {
      all: []
    }
  })
}
