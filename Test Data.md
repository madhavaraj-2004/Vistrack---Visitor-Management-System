# Sample Test Data for Digital Visitor Register System

## Sample Visitor Entries

Use these sample data entries to test the application:

### Visitor 1
- **Name:** Rahul Sharma
- **Mobile:** 9876543210
- **Purpose:** Attending workshop on Machine Learning
- **Date:** Auto-generated
- **Time:** Auto-generated

### Visitor 2
- **Name:** Priya Patel
- **Mobile:** 9123456789
- **Purpose:** Project discussion with faculty
- **Date:** Auto-generated
- **Time:** Auto-generated

### Visitor 3
- **Name:** Amit Kumar
- **Mobile:** 9988776655
- **Purpose:** Lab equipment maintenance
- **Date:** Auto-generated
- **Time:** Auto-generated

### Visitor 4
- **Name:** Sneha Reddy
- **Mobile:** 9445566778
- **Purpose:** Research work collaboration
- **Date:** Auto-generated
- **Time:** Auto-generated

### Visitor 5
- **Name:** Vikram Singh
- **Mobile:** 9556677889
- **Purpose:** Meeting regarding internship
- **Date:** Auto-generated
- **Time:** Auto-generated

---

## Testing Scenarios

### 1. Test Visitor Registration
- Fill the form with above sample data
- Submit the form
- Verify success message appears
- Check if form clears after submission

### 2. Test Mobile Number Validation
- Try entering less than 10 digits: `98765`
- Try entering letters: `abcd123456`
- Try entering more than 10 digits: `98765432101`
- Verify error messages appear

### 3. Test Required Fields
- Leave Name blank and submit
- Leave Mobile blank and submit
- Leave Purpose blank and submit
- Verify validation works

### 4. Test Admin Panel - View All
- Switch to Admin Panel
- Verify all submitted visitors are displayed
- Check if newest entries appear first

### 5. Test Search Functionality
- Search by name: "Rahul"
- Search by mobile: "9876543210"
- Search partial name: "Raj"
- Verify search results are accurate

### 6. Test Date Filter
- Select today's date
- Click "Filter by Date"
- Verify only today's visitors are shown
- Select a different date with no entries
- Verify "No visitors found" message

### 7. Test Delete Functionality
- Click delete button on any visitor
- Confirm deletion in the popup
- Verify visitor is removed from the list
- Verify total count updates

### 8. Test Reset Filters
- Apply search or date filter
- Click "Reset Filters"
- Verify all visitors are shown again

---

## Database Verification (Optional)

If you want to verify data in MongoDB:

1. Open MongoDB Compass or use MongoDB shell
2. Connect to: `mongodb://localhost:27017`
3. Select database: `visitor_register`
4. Select collection: `visitors`
5. View all documents

---

## API Testing with Browser or Postman

### 1. Get All Visitors
```
GET http://localhost:5000/api/visitors
```

### 2. Create Visitor
```
POST http://localhost:5000/api/visitors
Content-Type: application/json

{
  "name": "Test User",
  "mobile": "9876543210",
  "purpose": "Testing API",
  "date": "2024-01-15",
  "time": "10:30"
}
```

### 3. Search Visitors
```
GET http://localhost:5000/api/visitors/search?query=Rahul
```

### 4. Filter by Date
```
GET http://localhost:5000/api/visitors/filter?date=2024-01-15
```

### 5. Delete Visitor
```
DELETE http://localhost:5000/api/visitors/{visitor_id}
```

---

## Mobile Testing

1. Test on actual mobile device:
   - Find your computer's IP address
   - Access: `http://YOUR_IP:3000`
   - Test all features on mobile

2. Test using Chrome DevTools:
   - Press F12 in Chrome
   - Click device toolbar icon
   - Select different mobile devices
   - Test responsiveness

---

## Expected Results

✅ All forms should be mobile-friendly
✅ Data should save to MongoDB
✅ Search should be case-insensitive
✅ Date filter should work accurately
✅ Delete should show confirmation
✅ UI should be responsive on all devices
✅ No console errors should appear
✅ All API calls should return proper responses

---

## Performance Testing

1. Add 10+ visitor entries
2. Test search performance
3. Test date filtering with multiple dates
4. Verify UI remains responsive
5. Check if pagination is needed for large datasets
