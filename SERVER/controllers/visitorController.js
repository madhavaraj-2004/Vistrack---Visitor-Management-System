import Visitor from "../models/Visitor.js"

// Create new visitor entry
export const createVisitor = async (req, res) => {
  try {
    const { name, mobile, purpose, date, time } = req.body

    // Validate required fields
    if (!name || !mobile || !purpose || !date || !time) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      })
    }

    // Create new visitor
    const visitor = await Visitor.create({
      name,
      mobile,
      purpose,
      date,
      time,
    })

    res.status(201).json({
      success: true,
      message: "Visitor registered successfully",
      data: visitor,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating visitor entry",
      error: error.message,
    })
  }
}

// Get all visitors
export const getAllVisitors = async (req, res) => {
  try {
    const visitors = await Visitor.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: visitors.length,
      data: visitors,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching visitors",
      error: error.message,
    })
  }
}

// Search visitors by name or mobile
export const searchVisitors = async (req, res) => {
  try {
    const { query } = req.query

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Please provide a search query",
      })
    }

    const visitors = await Visitor.find({
      $or: [{ name: { $regex: query, $options: "i" } }, { mobile: { $regex: query, $options: "i" } }],
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: visitors.length,
      data: visitors,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error searching visitors",
      error: error.message,
    })
  }
}

// Filter visitors by date
export const filterByDate = async (req, res) => {
  try {
    const { date } = req.query

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Please provide a date",
      })
    }

    const visitors = await Visitor.find({ date }).sort({ time: -1 })

    res.status(200).json({
      success: true,
      count: visitors.length,
      data: visitors,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error filtering visitors",
      error: error.message,
    })
  }
}

// Delete visitor
export const deleteVisitor = async (req, res) => {
  try {
    const { id } = req.params

    const visitor = await Visitor.findById(id)

    if (!visitor) {
      return res.status(404).json({
        success: false,
        message: "Visitor not found",
      })
    }

    await Visitor.findByIdAndDelete(id)

    res.status(200).json({
      success: true,
      message: "Visitor deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting visitor",
      error: error.message,
    })
  }
}
