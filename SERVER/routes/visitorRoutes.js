import express from "express"
import {
  createVisitor,
  getAllVisitors,
  searchVisitors,
  filterByDate,
  deleteVisitor,
} from "../controllers/visitorController.js"
import { adminLogin, requireAdmin } from "../controllers/adminController.js"

const router = express.Router()

// POST - Create new visitor (public)
router.post("/visitors", createVisitor)

// Admin login (public)
router.post("/admin/login", adminLogin)

// The following routes are admin-only
router.get("/visitors", requireAdmin, getAllVisitors)
router.get("/visitors/search", requireAdmin, searchVisitors)
router.get("/visitors/filter", requireAdmin, filterByDate)
router.delete("/visitors/:id", requireAdmin, deleteVisitor)

export default router
