import 'dotenv/config'
import { app } from './server.js'
import { connectDatabase } from './utils/db.js'

const port = Number(process.env.PORT) || 8080

connectDatabase()
  .then(() => {
    const server = app.listen(port, () => console.log(`Easy Hire API listening on port ${port}`))
    server.on('error', error => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${port} is already in use. Set a different PORT in backend/.env.`)
      } else {
        console.error('Could not start the Easy Hire API:', error.message)
      }
      process.exit(1)
    })
  })
  .catch(error => {
    console.error(error.message)
    process.exit(1)
  })
