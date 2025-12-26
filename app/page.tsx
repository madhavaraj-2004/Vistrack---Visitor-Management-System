import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Mobile-Based Digital Visitor Register System
          </h1>
          <p className="text-lg text-muted-foreground text-balance">
            MERN stack application with automatic MongoDB Atlas setup
          </p>
        </div>

        {/* Important Notice */}
        <Alert className="mb-8 border-primary/50 bg-primary/5">
          <AlertDescription className="text-base">
            <strong>Simple Setup:</strong> Uses MongoDB Atlas cloud database - no local MongoDB installation needed!
            Database and collections are created automatically when you register your first visitor.
          </AlertDescription>
        </Alert>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Button size="lg" className="gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download ZIP (Click ⋯ above)
          </Button>
          <Button size="lg" variant="outline">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            View Full Documentation
          </Button>
        </div>

        {/* Features */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Features</CardTitle>
            <CardDescription>Complete visitor management solution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: "📱", title: "Mobile-Friendly", desc: "Responsive design for all devices" },
                { icon: "👤", title: "Visitor Registration", desc: "Easy form with photo upload" },
                { icon: "🔍", title: "Search & Filter", desc: "Find visitors by name, mobile, or date" },
                { icon: "🗑️", title: "Delete Records", desc: "Remove entries with confirmation" },
                { icon: "⏰", title: "Auto Date/Time", desc: "Automatic entry timestamp" },
                { icon: "🛡️", title: "RESTful API", desc: "Complete CRUD operations" },
              ].map((feature, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-lg border bg-card">
                  <div className="text-3xl">{feature.icon}</div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tech Stack */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Tech Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3 text-lg">Backend (SERVER)</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Node.js & Express.js
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    MongoDB & Mongoose
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Multer (file uploads)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    RESTful API with CORS
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-lg">Frontend (CLIENT)</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    React with Vite
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    JavaScript (ES6+)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Pure CSS with media queries
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Fetch API
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Installation Steps */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Quick Setup Guide</CardTitle>
            <CardDescription>Simple 5-step process with automatic database creation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Get MongoDB Atlas Connection</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Sign up at{" "}
                    <a
                      href="https://www.mongodb.com/cloud/atlas"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline"
                    >
                      MongoDB Atlas
                    </a>{" "}
                    (free) → Create cluster → Get connection string
                  </p>
                  <div className="bg-muted p-3 rounded-md font-mono text-xs">
                    mongodb+srv://user:pass@cluster.net/visitor_register_db
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Download & Install Backend</h3>
                  <div className="bg-muted p-3 rounded-md font-mono text-xs">
                    cd SERVER
                    <br />
                    npm install
                    <br /># Edit .env with your MongoDB URI
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Start Backend Server</h3>
                  <div className="bg-muted p-3 rounded-md font-mono text-xs">npm start</div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Connects to MongoDB Atlas automatically - no local MongoDB needed!
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Setup Frontend</h3>
                  <div className="bg-muted p-3 rounded-md font-mono text-xs">
                    cd CLIENT
                    <br />
                    npm install
                    <br />
                    npm run dev
                  </div>
                </div>
              </div>

              {/* Step 5 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  5
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Start Using</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Open http://localhost:3000 - Database automatically creates on first visitor registration!
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* MongoDB Atlas Benefits */}
        <Card className="mb-8 border-green-500/50 bg-green-500/5">
          <CardHeader>
            <CardTitle className="text-2xl">Why MongoDB Atlas?</CardTitle>
            <CardDescription>Cloud database with automatic setup</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span>No local MongoDB installation required</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span>Database and collections created automatically</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span>Free tier with 512MB storage (perfect for academic projects)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span>Access your data from anywhere</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span>Built-in backup and security features</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Project Structure */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Project Structure</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-4 rounded-md font-mono text-xs overflow-x-auto">
              <pre className="text-foreground">{`visitor-register-system/
├── SERVER/                    # Backend (Express + MongoDB)
│   ├── config/               # Database configuration
│   ├── controllers/          # Business logic
│   ├── models/               # Mongoose schemas
│   ├── routes/               # API endpoints
│   ├── uploads/              # Uploaded photos
│   ├── .env                  # Environment variables
│   └── server.js             # Entry point
│
├── CLIENT/                    # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── styles/           # CSS files
│   │   ├── App.jsx           # Main component
│   │   └── main.jsx          # Entry point
│   ├── package.json
│   └── vite.config.js
│
├── README.md                  # Full documentation
├── SETUP_INSTRUCTIONS.md      # Detailed setup guide
├── SAMPLE_TEST_DATA.md        # Test scenarios
└── VIVA_QUESTIONS_AND_ANSWERS.md  # Academic prep`}</pre>
            </div>
          </CardContent>
        </Card>

        {/* Documentation Files */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Documentation Files</CardTitle>
            <CardDescription>Comprehensive guides included in the download</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">📄 README.md</h3>
                <p className="text-sm text-muted-foreground">
                  Complete documentation with installation, API endpoints, and troubleshooting
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">⚙️ SETUP_INSTRUCTIONS.md</h3>
                <p className="text-sm text-muted-foreground">Step-by-step setup guide for Windows, macOS, and Linux</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">🧪 SAMPLE_TEST_DATA.md</h3>
                <p className="text-sm text-muted-foreground">Test data and scenarios to verify functionality</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">🎓 VIVA_QUESTIONS_AND_ANSWERS.md</h3>
                <p className="text-sm text-muted-foreground">
                  33 viva questions with detailed answers for academic preparation
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>M.Sc Computer Science Academic Project</p>
          <p className="mt-2">For detailed instructions, refer to README.md after downloading</p>
        </div>
      </div>
    </div>
  )
}
