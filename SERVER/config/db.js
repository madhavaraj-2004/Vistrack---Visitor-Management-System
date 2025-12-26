import mongoose from "mongoose"

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })

    console.log(`MongoDB Connected: ${conn.connection.host}`)
    console.log(`Database: ${conn.connection.name}`)

    console.log("Database and collections will be created automatically on first data insert")
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`)
    console.error("Please check your MONGODB_URI in .env file")
    process.exit(1)
  }
}

export default connectDB
